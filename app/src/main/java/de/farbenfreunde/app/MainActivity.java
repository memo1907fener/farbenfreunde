package de.farbenfreunde.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.UnknownHostException;
import java.util.Arrays;
import java.util.Locale;

/**
 * Die Android-Huelle von Farbenfreunde. Die App selbst (Malen, Spiele) liegt als Webseite in assets/www
 * und laeuft hier in einem WebView im Vollbild. Was eine Webseite nicht kann, erledigt die Huelle und
 * bietet es der Seite unter dem Namen "Android" an: sprechen, Bilder ablegen, Einstellungen merken, Updates.
 */
public class MainActivity extends Activity implements InstallReceiver.Listener {

    private WebView web;
    private TextToSpeech tts;
    private volatile boolean ttsReady;
    private volatile String pendingText;
    private volatile int pendingTempo = 1;
    private File imageDir;
    private SharedPreferences prefs;

    @Override
    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        imageDir = new File(getFilesDir(), "bilder");
        imageDir.mkdirs();
        prefs = getSharedPreferences("farbenfreunde", MODE_PRIVATE);

        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(0xFF, 0xF6, 0xE5));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        web.setLongClickable(false);
        web.setOnLongClickListener(v -> true);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient());
        web.addJavascriptInterface(new Bridge(), "Android");
        setContentView(web);
        hideBars();

        tts = new TextToSpeech(getApplicationContext(), status -> {
            if (status != TextToSpeech.SUCCESS || tts == null) {
                return;
            }
            try {
                tts.setLanguage(Locale.GERMANY);
            } catch (RuntimeException e) {
                // dann spricht das Handy in seiner eigenen Sprache
            }
            ttsReady = true;
            String text = pendingText;
            pendingText = null;
            if (text != null) {
                say(text, pendingTempo);
            }
        });

        web.loadUrl("file:///android_asset/www/index.html");
    }

    /** Vollbild ohne Statusleiste und Knoepfe; ein Wischen vom Rand blendet sie kurz ein. */
    @SuppressWarnings("deprecation")
    private void hideBars() {
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            hideBars();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        hideBars();
    }

    @Override
    protected void onPause() {
        // Ein angefangenes Bild aufheben, bevor die App in den Hintergrund geht.
        web.evaluateJavascript("window.farbenPause && window.farbenPause()", null);
        if (tts != null) {
            tts.stop();
        }
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        InstallReceiver.listener = null;
        if (tts != null) {
            tts.shutdown();
            tts = null;
        }
        web.destroy();
        super.onDestroy();
    }

    /** Zurueck schliesst erst Fenster und Spiele in der App; ganz oben legt es die App in den Hintergrund. */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("(window.farbenZurueck && window.farbenZurueck()) ? 1 : 0", result -> {
            if (!"1".equals(result)) {
                moveTaskToBack(true);
            }
        });
    }

    private void js(String code) {
        runOnUiThread(() -> {
            if (web != null) {
                web.evaluateJavascript(code, null);
            }
        });
    }

    private static String quote(String text) {
        return text == null ? "null" : JSONObject.quote(text);
    }

    private static String reason(Exception e) {
        if (e instanceof UnknownHostException) {
            return "keine Verbindung zum Internet";
        }
        String m = e.getMessage();
        return m == null || m.isEmpty() ? e.getClass().getSimpleName() : m;
    }

    private void say(String text, int tempo) {
        TextToSpeech t = tts;
        if (t == null) {
            return;
        }
        if (!ttsReady) {
            pendingText = text;
            pendingTempo = tempo;
            return;
        }
        if (text == null || text.isEmpty()) {
            t.stop();
            return;
        }
        t.setSpeechRate(tempo <= 0 ? 0.8f : tempo == 1 ? 1.0f : 1.25f);
        t.speak(text, TextToSpeech.QUEUE_FLUSH, null, "kleks");
    }

    private File imageFile(String name) {
        if (name == null || name.isEmpty() || name.contains("/") || name.contains("\\") || name.contains("..")) {
            return null;
        }
        return new File(imageDir, name);
    }

    @Override
    public void onInstallFailed(String message) {
        js("window.farbenUpdateStand && farbenUpdateStand(" + quote("Die Installation hat nicht geklappt. " + message) + ",true)");
    }

    /** Das sieht die Webseite als "Android". Die Aufrufe kommen nicht im Hauptfaden an. */
    private final class Bridge {

        @JavascriptInterface
        public String version() {
            return BuildConfig.VERSION_NAME;
        }

        @JavascriptInterface
        public boolean canUpdate() {
            return true;
        }

        @JavascriptInterface
        public void speak(String text, int tempo) {
            runOnUiThread(() -> say(text, tempo));
        }

        @JavascriptInterface
        public String imagesPath() {
            return "im Speicher der App auf diesem Handy";
        }

        /** Alle gespeicherten Bilder, das neueste zuerst: [{"name": "...", "time": 123}]. */
        @JavascriptInterface
        public String listImages() {
            JSONArray list = new JSONArray();
            try {
                File[] files = imageDir.listFiles((dir, name) -> name.endsWith(".png"));
                if (files != null) {
                    Arrays.sort(files, (a, b) -> Long.compare(b.lastModified(), a.lastModified()));
                    for (File f : files) {
                        JSONObject o = new JSONObject();
                        o.put("name", f.getName());
                        o.put("time", f.lastModified());
                        list.put(o);
                    }
                }
            } catch (Exception e) {
                // leere Liste
            }
            return list.toString();
        }

        @JavascriptInterface
        public boolean saveImage(String name, String base64) {
            File f = imageFile(name);
            if (f == null || base64 == null) {
                return false;
            }
            try {
                byte[] data = Base64.decode(base64, Base64.DEFAULT);
                File tmp = new File(imageDir, name + ".tmp");
                try (OutputStream out = new FileOutputStream(tmp)) {
                    out.write(data);
                }
                return tmp.renameTo(f);
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public String loadImage(String name) {
            File f = imageFile(name);
            if (f == null || !f.isFile()) {
                return "";
            }
            try (InputStream in = new FileInputStream(f)) {
                ByteArrayOutputStream out = new ByteArrayOutputStream();
                byte[] buf = new byte[65536];
                int n;
                while ((n = in.read(buf)) > 0) {
                    out.write(buf, 0, n);
                }
                return Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface
        public String getValue(String name) {
            return prefs.getString(name, "");
        }

        @JavascriptInterface
        public void setValue(String name, String value) {
            prefs.edit().putString(name, value).apply();
        }

        @JavascriptInterface
        public void exit() {
            runOnUiThread(MainActivity.this::finishAndRemoveTask);
        }

        /** Fragt auf GitHub nach einer neueren Version und meldet das Ergebnis an farbenUpdate(name, fehler). */
        @JavascriptInterface
        public void checkUpdate() {
            new Thread(() -> {
                try {
                    JSONObject v = Updater.check();
                    boolean newer = v.optInt("build", 0) > BuildConfig.VERSION_CODE;
                    js("window.farbenUpdate && farbenUpdate(" + (newer ? quote(v.optString("name", "")) : "null") + ",null)");
                } catch (Exception e) {
                    js("window.farbenUpdate && farbenUpdate(null," + quote(reason(e)) + ")");
                }
            }).start();
        }

        /** Laedt die neue APK und uebergibt sie dem Installer des Handys; Stand an farbenUpdateStand(text, fertig). */
        @JavascriptInterface
        public void installUpdate() {
            InstallReceiver.listener = MainActivity.this;
            new Thread(() -> {
                try {
                    Updater.install(MainActivity.this, percent ->
                            js("window.farbenUpdateStand && farbenUpdateStand(" + quote("Lade die neue Version … " + percent + " %") + ",false)"));
                    js("window.farbenUpdateStand && farbenUpdateStand(" + quote("Geladen. Bitte jetzt die Installation bestätigen.") + ",true)");
                } catch (Exception e) {
                    js("window.farbenUpdateStand && farbenUpdateStand(" + quote("Das hat nicht geklappt: " + reason(e)) + ",true)");
                }
            }).start();
        }
    }
}
