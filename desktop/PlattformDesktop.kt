// Farbenfreunde – alles, was nur unter Windows (am Computer) so gemacht wird:
// Zeit und Uhren, Bildpunkte, Ton, Sprache, Dateien, Drucken.

import java.awt.Desktop
import java.awt.Graphics2D
import java.awt.image.BufferedImage
import java.awt.image.DataBufferInt
import java.awt.print.PageFormat
import java.awt.print.Printable
import java.awt.print.PrinterJob
import java.io.File
import java.io.Writer
import java.net.ConnectException
import java.net.InetSocketAddress
import java.net.NoRouteToHostException
import java.net.Socket
import java.net.SocketTimeoutException
import java.net.UnknownHostException
import java.text.SimpleDateFormat
import java.util.Base64
import java.util.Date
import java.util.Properties
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicLong
import javax.imageio.ImageIO
import javax.print.DocFlavor
import javax.print.PrintServiceLookup
import javax.print.SimpleDoc
import javax.sound.sampled.AudioFormat
import javax.sound.sampled.AudioSystem
import javax.sound.sampled.LineEvent
import javax.swing.JFrame
import javax.swing.JOptionPane
import javax.swing.SwingUtilities
import kotlin.math.min

fun jetztMs(): Long = System.currentTimeMillis()

/** Ruft [aktion] regelmäßig auf, solange sie läuft. */
class Uhr(ms: Int, aktion: () -> Unit) {
    private val timer = javax.swing.Timer(ms) { aktion() }
    fun start() = timer.start()
    fun stop() = timer.stop()
}

// ---- Bildpunkte -------------------------------------------------------------

/** Die Bildpunkte eines Bildes als Zahlen (Deckkraft, Rot, Grün, Blau). Hier ist es das Bild selbst. */
fun pixelLesen(b: BufferedImage): IntArray = (b.raster.dataBuffer as DataBufferInt).data

/** Schreibt geänderte Bildpunkte zurück – hier nicht nötig, weil pixelLesen schon das Bild selbst liefert. */
fun pixelSchreiben(b: BufferedImage, p: IntArray) {}

fun bildKopie(b: BufferedImage): BufferedImage {
    val n = BufferedImage(b.width, b.height, b.type)
    val quelle = pixelLesen(b)
    System.arraycopy(quelle, 0, pixelLesen(n), 0, quelle.size)
    return n
}

fun bildLeeren(b: BufferedImage) = pixelLesen(b).fill(0)

// ---- Ton ----------------------------------------------------------------------

private val tonFormat = AudioFormat(Klang.RATE.toFloat(), 16, 1, true, false)

fun tonAusgabe(daten: ByteArray) {
    Thread {
        try {
            val clip = AudioSystem.getClip()
            clip.addLineListener { if (it.type == LineEvent.Type.STOP) clip.close() }
            clip.open(tonFormat, daten, 0, daten.size)
            clip.start()
        } catch (e: Throwable) {
            // kein Lautsprecher vorhanden – dann eben ohne Ton
        }
    }.apply { isDaemon = true }.start()
}

/**
 * Sprache: die in Windows eingebaute Sprachausgabe (System.Speech). Dafür läuft im Hintergrund ein kleiner
 * PowerShell-Prozess, dem die Sätze zeilenweise geschickt werden. Es wird nichts installiert und nichts ins
 * Internet gesendet. Fehlt die Sprachausgabe, bleibt die App einfach stumm.
 */
object Sprecher {
    private var prozess: Process? = null
    private var leitung: Writer? = null
    private val dienst = Executors.newSingleThreadExecutor { r -> Thread(r, "Sprecher").apply { isDaemon = true } }
    private val neuester = AtomicLong()

    /** Sprechtempo: 0 langsam, 1 normal, 2 schnell. */
    var tempo = 1
        set(wert) { field = wert; sende("!" + listOf(-3, 0, 3)[wert.coerceIn(0, 2)]) }

    fun start() {
        if (!System.getProperty("os.name", "").lowercase().startsWith("windows")) return
        dienst.execute {
            try {
                val skript = listOf(
                    "Add-Type -AssemblyName System.Speech",
                    "\$s = New-Object System.Speech.Synthesis.SpeechSynthesizer",
                    "try { \$v = \$s.GetInstalledVoices() | Where-Object { \$_.Enabled -and \$_.VoiceInfo.Culture.Name -like 'de*' } | Select-Object -First 1; " +
                        "if (\$v) { \$s.SelectVoice(\$v.VoiceInfo.Name) } } catch {}",
                    "while (\$true) { \$z = [Console]::In.ReadLine(); if (\$z -eq \$null) { break }; " +
                        "try { if (\$z.StartsWith('!')) { \$s.Rate = [int]\$z.Substring(1) } else { \$s.SpeakAsyncCancelAll(); if (\$z.Length -gt 0) { " +
                        "[void]\$s.SpeakAsync([Text.Encoding]::UTF8.GetString([Convert]::FromBase64String(\$z))) } } } catch {} }",
                ).joinToString("; ")
                val p = ProcessBuilder("powershell.exe", "-NoProfile", "-NonInteractive", "-Command", skript)
                    .redirectErrorStream(true)
                    .redirectOutput(ProcessBuilder.Redirect.to(File("NUL")))   // Ausgaben verwerfen
                    .start()
                prozess = p
                leitung = p.outputStream.bufferedWriter(Charsets.US_ASCII)
                if (tempo != 1) leitung?.apply { write("!" + listOf(-3, 0, 3)[tempo]); write("\n"); flush() }
            } catch (e: Throwable) {
                leitung = null
            }
        }
    }

    private fun sende(zeile: String) {
        dienst.execute {
            try { leitung?.apply { write(zeile); write("\n"); flush() } } catch (e: Throwable) { leitung = null }
        }
    }

    /**
     * Spricht den Text; ein neuer Satz unterbricht den alten. Ein leerer Text macht still.
     * [pauseMs] wartet vorher kurz, damit zum Beispiel erst das Tiergeräusch zu hören ist.
     */
    fun sag(text: String, pauseMs: Long = 0) {
        val nummer = neuester.incrementAndGet()
        dienst.execute {
            try {
                if (nummer != neuester.get()) return@execute        // schon überholt
                if (pauseMs > 0) Thread.sleep(pauseMs)
                if (nummer != neuester.get()) return@execute
                val l = leitung ?: return@execute
                // Als Base64 verschickt, damit Umlaute sicher ankommen.
                l.write(Base64.getEncoder().encodeToString(text.toByteArray(Charsets.UTF_8)))
                l.write("\n")
                l.flush()
            } catch (e: Throwable) {
                leitung = null
            }
        }
    }

    fun stop() {
        try { leitung?.close() } catch (e: Throwable) {}
        try { prozess?.destroy() } catch (e: Throwable) {}
    }
}

// ---- Dateien ---------------------------------------------------------------------

fun bilderOrdner(): File {
    System.getProperty("farbenfreunde.ordner")?.let { return File(it).apply { mkdirs() } }
    val heim = File(System.getProperty("user.home"))
    val bilder = listOf("Pictures", "Bilder").map { File(heim, it) }.firstOrNull { it.isDirectory } ?: heim
    return File(bilder, "Farbenfreunde").apply { mkdirs() }
}

/** Bilder als PNG-Dateien im Bilder-Ordner, Einstellungen und Spielstand in einer kleinen Textdatei daneben. */
object Speicher {
    private val wertDatei get() = File(bilderOrdner(), "spielstand.properties")

    val ort: String get() = bilderOrdner().path

    fun bilder(): List<BildEintrag> =
        (bilderOrdner().listFiles { f -> f.isFile && f.name.lowercase().endsWith(".png") } ?: emptyArray())
            .sortedByDescending { it.lastModified() }.map { BildEintrag(it.name, it.lastModified()) }

    fun speichere(b: BufferedImage, vorsilbe: String): Boolean = try {
        var datei: File
        var nr = 0
        do {                                                    // nie ein vorhandenes Bild überschreiben
            val zusatz = if (nr == 0) "" else "_$nr"
            datei = File(bilderOrdner(), vorsilbe + "_" + SimpleDateFormat("yyyy-MM-dd_HH-mm-ss").format(Date()) + zusatz + ".png")
            nr++
        } while (datei.exists())
        ImageIO.write(b, "png", datei)
        true
    } catch (e: Exception) {
        false
    }

    fun lade(eintrag: BildEintrag, fertig: (BufferedImage?) -> Unit) {
        fertig(try { ImageIO.read(File(bilderOrdner(), eintrag.name)) } catch (e: Exception) { null })
    }

    private fun alle(): Properties {
        val p = Properties()
        try { if (wertDatei.isFile) wertDatei.inputStream().use { p.load(it) } } catch (e: Exception) {}
        return p
    }

    fun wert(name: String): String? = alle().getProperty(name)

    fun setzeWert(name: String, wert: String) {
        try {
            val p = alle()
            p.setProperty(name, wert)
            wertDatei.outputStream().use { p.store(it, "Farbenfreunde: Spielstand und Einstellungen") }
        } catch (e: Exception) {
            // dann eben nur bis zum Beenden gemerkt
        }
    }
}

// ---- Rest --------------------------------------------------------------------------

object Plattform {
    const val name = "Windows"
    const val version = "6"
    const val bildFaktor = 1.5
    const val finger = false
    const val kannBon = true
    const val kannDrucken = true
    const val kannOrdner = true
    const val kannVollbild = true
    const val kannUpdate = false
    var fenster: JFrame? = null

    fun drucken(flach: BufferedImage) {
        try {
            val auftrag = PrinterJob.getPrinterJob()
            auftrag.setJobName("Farbenfreunde")
            val seitenformat = auftrag.defaultPage()
            seitenformat.orientation = PageFormat.LANDSCAPE
            auftrag.setPrintable(Printable { g, pf, nr ->
                if (nr > 0) return@Printable Printable.NO_SUCH_PAGE
                val g2 = g as Graphics2D
                val s = min(pf.imageableWidth / flach.width, pf.imageableHeight / flach.height)
                g2.translate(pf.imageableX + (pf.imageableWidth - flach.width * s) / 2,
                    pf.imageableY + (pf.imageableHeight - flach.height * s) / 2)
                g2.scale(s, s)
                g2.drawImage(flach, 0, 0, null)
                Printable.PAGE_EXISTS
            }, seitenformat)
            if (auftrag.printDialog()) Thread { try { auftrag.print() } catch (e: Exception) {} }.start()
        } catch (e: Throwable) {
            // kein Drucker
        }
    }

    // Bondrucker: gemerkt als "win|Name" (in Windows eingerichtet) oder "net|Adresse:Port" (Netzwerk).
    private const val NETZ = "Netzwerk-Drucker (IP-Adresse eingeben) …"
    private const val KEINER = "Kein Bondrucker"

    val bonDrucker: String get() = (Speicher.wert("bondrucker") ?: "").substringAfter("|")

    fun waehleBonDrucker(fertig: () -> Unit) {
        try {
            val installiert = PrintServiceLookup.lookupPrintServices(null, null).map { it.name }
            val wahl = JOptionPane.showInputDialog(fenster, "Welcher Drucker hat die 80-mm-Rolle?", "Bondrucker einstellen",
                JOptionPane.PLAIN_MESSAGE, null, (installiert + NETZ + KEINER).toTypedArray(), bonDrucker.takeIf { it in installiert }) as String?
            when (wahl) {
                null -> {}
                KEINER -> Speicher.setzeWert("bondrucker", "")
                NETZ -> {
                    val adresse = JOptionPane.showInputDialog(fenster, "IP-Adresse des Druckers, zum Beispiel 192.168.1.50\n(steht auf dem Selbsttest-Bon des Druckers)",
                        "Netzwerk-Drucker", JOptionPane.PLAIN_MESSAGE) as String?
                    if (!adresse.isNullOrBlank()) Speicher.setzeWert("bondrucker", "net|" + adresse.trim())
                }
                else -> Speicher.setzeWert("bondrucker", "win|$wahl")
            }
        } catch (e: Throwable) {
            // keine Druckerliste verfügbar
        }
        fertig()
    }

    /** Schickt fertige Druckbefehle an den Bondrucker; [stand] bekommt Text, ob es ein Fehler ist und ob Schluss ist. */
    fun druckeBon(daten: ByteArray, stand: (text: String, fehler: Boolean, fertig: Boolean) -> Unit) {
        val (art, ziel) = (Speicher.wert("bondrucker") ?: "|").let { it.substringBefore("|") to it.substringAfter("|") }
        Thread {
            val fehler: String? = try {
                if (art == "net") sendeNetz(ziel, daten) else sendeWindows(ziel, daten)
                null
            } catch (e: Exception) {
                when (e) {
                    is SocketTimeoutException, is ConnectException, is NoRouteToHostException, is UnknownHostException ->
                        "Der Drucker antwortet nicht. Ist er an, und stimmt die Adresse?"
                    else -> "Das hat nicht geklappt: " + (e.message ?: e.javaClass.simpleName)
                }
            }
            SwingUtilities.invokeLater { stand(fehler ?: "An den Drucker geschickt.", fehler != null, true) }
        }.start()
    }

    private fun sendeNetz(ziel: String, daten: ByteArray) {
        val port = ziel.substringAfterLast(":", "9100").toIntOrNull() ?: 9100          // 9100: üblicher Anschluss von Bondruckern
        Socket().use { s ->
            s.connect(InetSocketAddress(ziel.substringBeforeLast(":"), port), 5000)
            s.getOutputStream().apply { write(daten); flush() }
            s.shutdownOutput()
            Thread.sleep(500)
        }
    }

    /** Reicht die Befehle unverändert an den Windows-Druckertreiber weiter. */
    private fun sendeWindows(name: String, daten: ByteArray) {
        val dienst = PrintServiceLookup.lookupPrintServices(null, null).firstOrNull { it.name == name }
            ?: throw Exception("Der Drucker „$name“ ist in Windows nicht mehr da.")
        dienst.createPrintJob().print(SimpleDoc(daten, DocFlavor.BYTE_ARRAY.AUTOSENSE, null), null)
    }

    fun oeffneOrdner() { try { Desktop.getDesktop().open(bilderOrdner()) } catch (e: Throwable) {} }

    fun vollbild() {
        val f = fenster ?: return
        val randlos = !f.isUndecorated
        f.dispose()
        f.isUndecorated = randlos
        f.extendedState = JFrame.MAXIMIZED_BOTH
        f.isVisible = true
    }

    fun beenden() { System.exit(0) }

    fun sucheUpdate(fertig: (neu: String?, fehler: String?) -> Unit) = fertig(null, null)
    fun installiereUpdate(stand: (text: String, fertig: Boolean) -> Unit) = stand("", true)
}
