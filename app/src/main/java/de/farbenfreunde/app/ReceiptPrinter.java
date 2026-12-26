package de.farbenfreunde.app;

import android.annotation.SuppressLint;
import android.app.PendingIntent;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothManager;
import android.bluetooth.BluetoothSocket;
import android.content.Context;
import android.content.Intent;
import android.hardware.usb.UsbConstants;
import android.hardware.usb.UsbDevice;
import android.hardware.usb.UsbDeviceConnection;
import android.hardware.usb.UsbEndpoint;
import android.hardware.usb.UsbInterface;
import android.hardware.usb.UsbManager;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/** Findet Bondrucker (gekoppeltes Bluetooth, USB, Netzwerk) und schickt ihnen fertige ESC/POS-Befehle. */
final class ReceiptPrinter {

    /** Der uebliche serielle Bluetooth-Dienst (SPP), den Bondrucker anbieten. */
    private static final UUID SERIAL = UUID.fromString("00001101-0000-1000-8000-00805F9B34FB");
    private static final int NETWORK_PORT = 9100;

    /** Ein Fehler, dessen Text so auf dem Bildschirm stehen darf. */
    static final class Problem extends Exception {
        Problem(String message) {
            super(message);
        }
    }

    /** Ein Drucker: kind = bt, usb oder net. */
    static final class Target {
        final String kind;
        final String address;
        final String name;

        Target(String kind, String address, String name) {
            this.kind = kind;
            this.address = address;
            this.name = name;
        }

        String label() {
            return (kind.equals("bt") ? "Bluetooth: " : "USB: ") + name;
        }

        String save() {
            return kind + "|" + address + "|" + name;
        }

        static Target load(String saved) {
            String[] p = saved == null ? new String[0] : saved.split("\\|", 3);
            return p.length == 3 ? new Target(p[0], p[1], p[2]) : null;
        }
    }

    private ReceiptPrinter() {
    }

    private static BluetoothAdapter bluetooth(Context ctx) {
        BluetoothManager m = (BluetoothManager) ctx.getSystemService(Context.BLUETOOTH_SERVICE);
        return m == null ? null : m.getAdapter();
    }

    @SuppressLint("MissingPermission")
    static List<Target> find(Context ctx) {
        List<Target> list = new ArrayList<>();
        UsbManager usb = (UsbManager) ctx.getSystemService(Context.USB_SERVICE);
        if (usb != null) {
            for (UsbDevice d : usb.getDeviceList().values()) {
                if (printerInterface(d) != null) {
                    String name = d.getProductName();
                    list.add(new Target("usb", d.getVendorId() + ":" + d.getProductId(), name == null ? "Drucker" : name));
                }
            }
        }
        try {
            BluetoothAdapter bt = bluetooth(ctx);
            if (bt != null) {
                for (BluetoothDevice d : bt.getBondedDevices()) {
                    String name = d.getName();
                    list.add(new Target("bt", d.getAddress(), name == null ? d.getAddress() : name));
                }
            }
        } catch (SecurityException e) {
            // Bluetooth nicht erlaubt: dann ohne
        }
        return list;
    }

    static void print(Context ctx, Target t, byte[] data) throws Exception {
        switch (t.kind) {
            case "bt":
                printBluetooth(ctx, t, data);
                break;
            case "usb":
                printUsb(ctx, t, data);
                break;
            default:
                printNetwork(t, data);
        }
    }

    @SuppressLint("MissingPermission")
    private static void printBluetooth(Context ctx, Target t, byte[] data) throws Exception {
        BluetoothAdapter bt = bluetooth(ctx);
        if (bt == null || !bt.isEnabled()) {
            throw new Problem("Bluetooth ist ausgeschaltet.");
        }
        try (BluetoothSocket s = bt.getRemoteDevice(t.address).createRfcommSocketToServiceRecord(SERIAL)) {
            s.connect();
            OutputStream out = s.getOutputStream();
            for (int i = 0; i < data.length; i += 1024) {
                out.write(data, i, Math.min(1024, data.length - i));
            }
            out.flush();
            // Wer sofort auflegt, schneidet bei manchen Druckern das Ende ab.
            Thread.sleep(2000);
        } catch (SecurityException e) {
            throw new Problem("Die App darf Bluetooth nicht benutzen. Bitte den Drucker neu einstellen.");
        }
    }

    private static void printNetwork(Target t, byte[] data) throws Exception {
        String host = t.address;
        int port = NETWORK_PORT;
        int colon = host.lastIndexOf(':');
        if (colon > 0) {
            try {
                port = Integer.parseInt(host.substring(colon + 1).trim());
            } catch (NumberFormatException e) {
                throw new Problem("Die Adresse des Druckers stimmt nicht: " + host);
            }
            host = host.substring(0, colon);
        }
        try (Socket s = new Socket()) {
            s.connect(new InetSocketAddress(host, port), 5000);
            OutputStream out = s.getOutputStream();
            out.write(data);
            out.flush();
            s.shutdownOutput();
            Thread.sleep(500);
        } catch (IOException e) {
            throw new Problem("Der Drucker antwortet nicht. Ist er an, und stimmt die Adresse?");
        }
    }

    private static UsbInterface printerInterface(UsbDevice d) {
        for (int i = 0; i < d.getInterfaceCount(); i++) {
            if (d.getInterface(i).getInterfaceClass() == UsbConstants.USB_CLASS_PRINTER) {
                return d.getInterface(i);
            }
        }
        return null;
    }

    private static void printUsb(Context ctx, Target t, byte[] data) throws Exception {
        UsbManager usb = (UsbManager) ctx.getSystemService(Context.USB_SERVICE);
        UsbDevice device = null;
        for (UsbDevice d : usb.getDeviceList().values()) {
            if ((d.getVendorId() + ":" + d.getProductId()).equals(t.address)) {
                device = d;
            }
        }
        if (device == null) {
            throw new Problem("Der Drucker ist nicht am USB-Anschluss.");
        }
        if (!usb.hasPermission(device)) {
            // Android fragt nach; hier bis zu 30 Sekunden auf die Antwort warten.
            Intent answer = new Intent("de.farbenfreunde.app.USB").setPackage(ctx.getPackageName());
            usb.requestPermission(device, PendingIntent.getBroadcast(ctx, 0, answer, PendingIntent.FLAG_IMMUTABLE));
            for (int i = 0; i < 150 && !usb.hasPermission(device); i++) {
                Thread.sleep(200);
            }
            if (!usb.hasPermission(device)) {
                throw new Problem("Der USB-Drucker wurde nicht erlaubt.");
            }
        }
        UsbInterface face = printerInterface(device);
        UsbEndpoint out = null;
        for (int i = 0; face != null && i < face.getEndpointCount(); i++) {
            UsbEndpoint e = face.getEndpoint(i);
            if (e.getType() == UsbConstants.USB_ENDPOINT_XFER_BULK && e.getDirection() == UsbConstants.USB_DIR_OUT) {
                out = e;
            }
        }
        UsbDeviceConnection c = out == null ? null : usb.openDevice(device);
        if (c == null) {
            throw new Problem("Der USB-Drucker lässt sich nicht öffnen.");
        }
        try {
            if (!c.claimInterface(face, true)) {
                throw new Problem("Der USB-Drucker wird gerade anders benutzt.");
            }
            int done = 0;
            while (done < data.length) {
                int n = c.bulkTransfer(out, data, done, Math.min(4096, data.length - done), 10000);
                if (n <= 0) {
                    throw new Problem("Der Drucker nimmt nichts an. Ist noch Papier drin?");
                }
                done += n;
            }
            c.releaseInterface(face);
        } finally {
            c.close();
        }
    }
}
