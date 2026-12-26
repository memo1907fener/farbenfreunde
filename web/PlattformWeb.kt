// Farbenfreunde (Android/Web) – alles, was auf dem Handy anders gemacht wird als unter Windows:
// Zeit und Uhren, Bildpunkte, Ton, Sprache, Speichern, Updates, die Zeichenfläche und der Finger.
//
// Die App läuft in der Android-Hülle in einem eingebetteten Browserfenster (WebView). Was der Browser
// nicht kann – sprechen, Bilder in den Gerätespeicher legen, Updates laden –, erledigt die Hülle;
// sie ist hier als "Android" erreichbar. Ohne Hülle (im normalen Browser, zum Testen) gibt es Ersatz.

import fx.awt.Graphics2D
import fx.awt.Rectangle
import fx.awt.geom.AffineTransform
import fx.awt.image.BufferedImage
import kotlin.math.max
import kotlin.math.min

private val fenster: dynamic = js("window")
private val dokument: dynamic = js("document")

/** Die Android-Hülle – oder null, wenn die App in einem normalen Browser läuft. */
private val huelle: dynamic = js("(typeof window.Android === 'undefined') ? null : window.Android")

fun jetztMs(): Long = (js("Date.now()") as Double).toLong()

/** Ruft [aktion] regelmäßig auf, solange sie läuft. */
class Uhr(private val ms: Int, private val aktion: () -> Unit) {
    private var nummer: dynamic = null
    fun start() { if (nummer == null) nummer = fenster.setInterval({ aktion() }, ms) }
    fun stop() { if (nummer != null) { fenster.clearInterval(nummer); nummer = null } }
}

// ---- Bildpunkte -------------------------------------------------------------

/** Die Bildpunkte eines Bildes als Zahlen (Deckkraft, Rot, Grün, Blau) – eine Kopie; Änderungen mit pixelSchreiben zurückgeben. */
fun pixelLesen(b: BufferedImage): IntArray {
    val roh = b.ctx.getImageData(0, 0, b.width, b.height).data
    val p: IntArray = js("new Int32Array(roh.buffer)").unsafeCast<IntArray>()     // im Speicher liegt Rot vorn, Blau hinten
    for (i in p.indices) {
        val v = p[i]
        p[i] = (v and -16711936) or ((v and 0xFF) shl 16) or ((v shr 16) and 0xFF)    // Rot und Blau tauschen
    }
    return p
}

fun pixelSchreiben(b: BufferedImage, p: IntArray) {
    val bild = b.ctx.createImageData(b.width, b.height)
    val roh = bild.data
    val ziel: IntArray = js("new Int32Array(roh.buffer)").unsafeCast<IntArray>()
    for (i in p.indices) {
        val v = p[i]
        ziel[i] = (v and -16711936) or ((v and 0xFF) shl 16) or ((v shr 16) and 0xFF)
    }
    b.ctx.putImageData(bild, 0, 0)
}

fun bildKopie(b: BufferedImage): BufferedImage {
    val n = BufferedImage(b.width, b.height, b.type)
    n.ctx.clearRect(0, 0, b.width, b.height)
    n.ctx.drawImage(b.canvas, 0, 0)
    return n
}

fun bildLeeren(b: BufferedImage) {
    b.ctx.save()
    b.ctx.setTransform(1, 0, 0, 1, 0, 0)
    b.ctx.clearRect(0, 0, b.width, b.height)
    b.ctx.restore()
}

// ---- Ton ----------------------------------------------------------------------

private var tonAnlage: dynamic = null
private val tonPuffer: dynamic = js("new Map()")

/** Spielt einen berechneten Ton ab (16 Bit, ein Kanal). Jeder Ton wird nur einmal umgewandelt. */
fun tonAusgabe(daten: ByteArray) {
    try {
        if (tonAnlage == null) tonAnlage = js("new (window.AudioContext || window.webkitAudioContext)()")
        val anlage = tonAnlage
        if (anlage.state == "suspended") anlage.resume()
        var puffer = tonPuffer.get(daten)
        if (puffer == null) {
            val n = daten.size / 2
            puffer = anlage.createBuffer(1, n, Klang.RATE)
            val kanal = puffer.getChannelData(0)
            for (i in 0 until n) {
                val wert = (daten[i * 2].toInt() and 0xFF) or (daten[i * 2 + 1].toInt() shl 8)
                kanal[i] = wert / 32768.0
            }
            tonPuffer.set(daten, puffer)
        }
        val quelle = anlage.createBufferSource()
        quelle.buffer = puffer
        quelle.connect(anlage.destination)
        quelle.start()
    } catch (e: Throwable) {
        // kein Ton möglich – dann eben ohne
    }
}

/** Sprache: in der Android-Hülle die Sprachausgabe des Handys, im Browser dessen eigene (falls vorhanden). */
object Sprecher {
    private var nummer = 0

    /** Sprechtempo: 0 langsam, 1 normal, 2 schnell. */
    var tempo = 1

    fun start() {}

    fun sag(text: String, pauseMs: Long = 0) {
        val meine = ++nummer
        if (pauseMs > 0) fenster.setTimeout({ if (meine == nummer) sprich(text) }, pauseMs.toInt()) else sprich(text)
    }

    private fun sprich(text: String) {
        try {
            if (huelle != null) { huelle.speak(text, tempo); return }
            val synth = fenster.speechSynthesis ?: return
            synth.cancel()
            if (text.isEmpty()) return
            val satz: dynamic = js("new SpeechSynthesisUtterance()")
            satz.text = text; satz.lang = "de-DE"; satz.rate = listOf(0.8, 1.0, 1.25)[tempo]
            synth.speak(satz)
        } catch (e: Throwable) {
        }
    }

    fun stop() { nummer++; try { if (huelle != null) huelle.speak("", tempo) else fenster.speechSynthesis?.cancel() } catch (e: Throwable) {} }
}

// ---- Speichern ---------------------------------------------------------------------

private fun zwei(n: Int) = if (n < 10) "0$n" else "$n"

/** Bilder liegen in der Android-Hülle als PNG-Dateien im Speicher der App; im Browser nur bis zum Schließen. */
object Speicher {
    private val ersatzBilder = LinkedHashMap<String, String>()      // Name -> Bilddaten (nur ohne Hülle)
    private val ersatzZeit = HashMap<String, Long>()

    val ort: String get() = if (huelle != null) (huelle.imagesPath() as String) else "im Browser (nur bis zum Schließen)"

    fun bilder(): List<BildEintrag> {
        if (huelle == null) return ersatzBilder.keys.map { BildEintrag(it, ersatzZeit[it] ?: 0L) }.sortedByDescending { it.zeit }
        return try {
            val liste: dynamic = JSON.parse<dynamic>(huelle.listImages() as String)
            val n: Int = liste.length
            (0 until n).map { BildEintrag(liste[it].name as String, (liste[it].time as Double).toLong()) }
        } catch (e: Throwable) {
            emptyList()
        }
    }

    fun speichere(b: BufferedImage, vorsilbe: String): Boolean = try {
        val d: dynamic = js("new Date()")
        val basis = vorsilbe + "_" + d.getFullYear() + "-" + zwei(d.getMonth() + 1) + "-" + zwei(d.getDate()) + "_" +
            zwei(d.getHours()) + "-" + zwei(d.getMinutes()) + "-" + zwei(d.getSeconds())
        val vorhandene = bilder().map { it.name }.toHashSet()
        var name = "$basis.png"
        var nr = 1
        while (name in vorhandene) { name = basis + "_" + nr + ".png"; nr++ }      // nie ein vorhandenes Bild überschreiben
        val daten = b.canvas.toDataURL("image/png") as String
        if (huelle != null) huelle.saveImage(name, daten.substringAfter("base64,")) as Boolean
        else { ersatzBilder[name] = daten; ersatzZeit[name] = jetztMs(); true }
    } catch (e: Throwable) {
        false
    }

    fun lade(eintrag: BildEintrag, fertig: (BufferedImage?) -> Unit) {
        try {
            val daten: String = if (huelle != null) "data:image/png;base64," + (huelle.loadImage(eintrag.name) as String)
                                else ersatzBilder[eintrag.name] ?: ""
            if (daten.length < 40) { fertig(null); return }
            val bild: dynamic = js("new Image()")
            bild.onload = {
                val b = BufferedImage(bild.naturalWidth as Int, bild.naturalHeight as Int, BufferedImage.TYPE_INT_ARGB)
                b.ctx.drawImage(bild, 0, 0)
                fertig(b)
            }
            bild.onerror = { fertig(null) }
            bild.src = daten
        } catch (e: Throwable) {
            fertig(null)
        }
    }

    /** Gemerkte Einstellungen und Sterne: in der Hülle bei den App-Daten, im Browser in dessen Speicher. */
    fun wert(name: String): String? = try {
        if (huelle != null) (huelle.getValue(name) as String?)?.takeIf { it.isNotEmpty() }
        else fenster.localStorage.getItem("farbenfreunde." + name) as String?
    } catch (e: Throwable) { null }

    fun setzeWert(name: String, wert: String) {
        try { if (huelle != null) huelle.setValue(name, wert) else fenster.localStorage.setItem("farbenfreunde." + name, wert) } catch (e: Throwable) {}
    }
}

// ---- Rest --------------------------------------------------------------------------

object Plattform {
    val name: String = if (huelle != null) "Android" else "Browser"
    val version: String = if (huelle != null) (huelle.version() as String) else "Web"

    /** So viel feiner als das Blatt (1116 x 700) wird das Bild gespeichert: je nach Bildschirm 1 bis 1,5. */
    val bildFaktor: Double = run {
        // Beim Start kennt das Fenster seine Höhe manchmal noch nicht – dann hilft die kurze Bildschirmseite.
        val schirm = min((fenster.screen.width as Double?) ?: 0.0, (fenster.screen.height as Double?) ?: 0.0) * 0.92
        val hoehe = max((fenster.innerHeight as Double?) ?: 0.0, schirm)
        (hoehe * ((fenster.devicePixelRatio as Double?) ?: 1.0) / 960.0).coerceIn(1.0, 1.5)
    }

    const val finger = true
    val kannBon: Boolean = huelle != null
    val kannDrucken: Boolean = huelle != null
    const val kannOrdner = false
    const val kannVollbild = false
    val kannUpdate: Boolean = huelle != null && (huelle.canUpdate() as Boolean)

    /** Normaler Drucker: Android zeigt sein eigenes Druckfenster. */
    fun drucken(flach: BufferedImage) {
        if (huelle != null) huelle.printImage((flach.canvas.toDataURL("image/png") as String).substringAfter("base64,"))
    }

    /** Name des eingestellten Bondruckers, leer = keiner. */
    val bonDrucker: String get() = if (huelle != null) (huelle.receiptPrinter() as String) else ""

    private var druckerGewaehlt: (() -> Unit)? = null
    private var druckStand: ((String, Boolean, Boolean) -> Unit)? = null

    fun waehleBonDrucker(fertig: () -> Unit) {
        if (huelle == null) return
        druckerGewaehlt = fertig
        huelle.chooseReceiptPrinter()
    }

    /** Schickt fertige Druckbefehle an den Bondrucker; [stand] bekommt Text, ob es ein Fehler ist und ob Schluss ist. */
    fun druckeBon(daten: ByteArray, stand: (text: String, fehler: Boolean, fertig: Boolean) -> Unit) {
        if (huelle == null) { stand("Das geht nur in der App.", true, true); return }
        druckStand = stand
        val roh = StringBuilder()
        for (b in daten) roh.append((b.toInt() and 255).toChar())
        huelle.printReceipt(fenster.btoa(roh.toString()) as String)
    }

    fun oeffneOrdner() {}
    fun vollbild() {}
    fun beenden() { if (huelle != null) huelle.exit() }

    private var updateFertig: ((String?, String?) -> Unit)? = null
    private var updateStand: ((String, Boolean) -> Unit)? = null

    init {
        // Die Hülle antwortet später über diese Funktionen.
        fenster.farbenUpdate = { neu: String?, fehler: String? -> updateFertig?.invoke(neu, fehler) }
        fenster.farbenDrucker = { druckerGewaehlt?.invoke() }
        fenster.farbenDruck = { text: String, fehler: Boolean, fertig: Boolean -> druckStand?.invoke(text, fehler, fertig) }
        fenster.farbenUpdateStand = { text: String, fertig: Boolean -> updateStand?.invoke(text, fertig) }
    }

    /** Fragt nach einer neueren Version; [fertig] bekommt ihren Namen (oder null) und eine Fehlermeldung (oder null). */
    fun sucheUpdate(fertig: (neu: String?, fehler: String?) -> Unit) {
        if (huelle == null) { fertig(null, null); return }
        updateFertig = fertig
        huelle.checkUpdate()
    }

    fun installiereUpdate(stand: (text: String, fertig: Boolean) -> Unit) {
        if (huelle == null) { stand("", true); return }
        updateStand = stand
        huelle.installUpdate()
    }
}

// ---- Zeichenfläche und Finger ---------------------------------------------------------

/** Die sichtbare Zeichenfläche: füllt das ganze Fenster und sammelt, was neu gezeichnet werden muss. */
class Flaeche : Gastgeber {
    private val canvas: dynamic = dokument.getElementById("flaeche")
    private val ctx: dynamic = canvas.getContext("2d")
    private var dpr = 1.0
    override var breite = 1
    override var hoehe = 1
    lateinit var app: MalApp

    private var alles = true
    private var l = 0; private var o = 0; private var r = 0; private var u = 0      // gesammelter Bereich
    private var bestellt = false

    fun passeAn() {
        dpr = (fenster.devicePixelRatio as Double?) ?: 1.0
        breite = max(1, (fenster.innerWidth as Double).toInt())
        hoehe = max(1, (fenster.innerHeight as Double).toInt())
        canvas.width = (breite * dpr).toInt()
        canvas.height = (hoehe * dpr).toInt()
        canvas.style.width = "" + breite + "px"
        canvas.style.height = "" + hoehe + "px"
        neuZeichnen()
    }

    override fun neuZeichnen() { alles = true; bestelle() }

    override fun neuZeichnen(x: Int, y: Int, b: Int, h: Int) {
        if (!alles) {
            if (r <= l) { l = x; o = y; r = x + b; u = y + h }
            else { l = min(l, x); o = min(o, y); r = max(r, x + b); u = max(u, y + h) }
        }
        bestelle()
    }

    private fun bestelle() {
        if (bestellt) return
        bestellt = true
        fenster.requestAnimationFrame({ _: Double -> zeichneJetzt() })
    }

    /** Zeichnet sofort (sonst beim nächsten Bildwechsel). */
    fun zeichneJetzt() {
        bestellt = false
        val teil = if (alles || r <= l) null else Rectangle(l, o, r - l, u - o)
        alles = false; l = 0; r = 0
        val g = Graphics2D(ctx, AffineTransform.getScaleInstance(dpr, dpr), teil)
        try { app.zeichne(g, teil) } finally { g.dispose() }
    }

    fun verbinde() {
        var unten = false
        canvas.addEventListener("pointerdown", { e: dynamic ->
            if (e.isPrimary as Boolean) {
                unten = true
                try { canvas.setPointerCapture(e.pointerId) } catch (f: Throwable) {}
                app.druck(app.zuX(e.clientX as Double), app.zuY(e.clientY as Double))
            }
            e.preventDefault()
        })
        canvas.addEventListener("pointermove", { e: dynamic ->
            if (e.isPrimary as Boolean) {
                val x = app.zuX(e.clientX as Double); val y = app.zuY(e.clientY as Double)
                if (unten) app.zieh(x, y) else if (e.pointerType == "mouse") app.bewegt(x, y)
            }
            e.preventDefault()
        })
        val ende = { e: dynamic ->
            if (e.isPrimary as Boolean) {
                if (unten) { unten = false; app.los() }
                app.bewegt(-1.0, -1.0)
            }
            e.preventDefault()
        }
        canvas.addEventListener("pointerup", ende)
        canvas.addEventListener("pointercancel", ende)
        canvas.addEventListener("contextmenu", { e: dynamic -> e.preventDefault() })
        fenster.addEventListener("resize", { _: dynamic -> passeAn() })
    }
}

fun main() {
    val flaeche = Flaeche()
    flaeche.passeAn()                    // erst die Größe, dann die App (sie liest die Fenstergröße)
    val app = MalApp(flaeche)
    flaeche.app = app
    flaeche.verbinde()
    app.starteLeben()
    app.begruessen()
    flaeche.neuZeichnen()
    testHaken(app, flaeche)
    // Die Hülle ruft das beim Zurück-Knopf: erst Fenster schließen, dann Spiele verlassen.
    fenster.farbenZurueck = {
        if (app.overlay != 0) { app.abbrechen(); true }
        else if (app.modus == 1) { app.verlasseSpiele(); true }
        else false
    }
    // Beim Verlassen der App das Bild aufheben.
    fenster.farbenPause = { app.sichereBeiPause() }
}
