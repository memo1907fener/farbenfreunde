// Farbenfreunde – das Bild selbst: Papier, Figuren, Werkzeuge, Füllen, Spiegeln, Rückgängig.
//
//  Von unten nach oben:
//    grund    – die gewählte Welt (Hintergrund)
//    farbe    – alles, was das Kind aufs Papier malt
//    figuren  – Tiere, Formen und Sticker. Sie liegen auf dem Papier, lassen sich
//               anfassen und tragen ihre eigene Bemalung, die mit ihnen wandert.
//
//  Alle Angaben von außen sind "Blattmaße" (1116 x 700). Intern ist das Papier
//  um den Faktor K größer, damit es auf großen Bildschirmen scharf bleibt.

import java.awt.AlphaComposite
import java.awt.Color
import java.awt.Graphics2D
import java.awt.geom.AffineTransform
import java.awt.geom.Ellipse2D
import java.awt.geom.Point2D
import java.awt.geom.QuadCurve2D
import java.awt.geom.Rectangle2D
import java.awt.image.BufferedImage
import kotlin.random.Random
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin
import kotlin.math.sqrt

const val BLATT_B = 1116
const val BLATT_H = 700
val K: Double = Plattform.bildFaktor      // Windows 1,5 – auf dem Handy kleiner, das spart Speicher
val MB = (BLATT_B * K).toInt()
val MH = (BLATT_H * K).toInt()
const val MERKE_SCHRITTE = 15

const val F_RASTER = 512                    // Bildpunkte der Bemalung einer Figur (Breite = Höhe)
const val F_RAND = 40.0                     // die Bemalung deckt -40..40 Figurmaße ab
const val F_PX = F_RASTER / (2 * F_RAND)    // Bildpunkte je Figurmaß

private val GLITZER = listOf(c(0xFFF59D), WEISS, c(0xFFD54F), c(0xFFC1E3))
private val ZAUBER = listOf(c(0xFF5A5F), c(0xFFD23F), c(0x3DDC97), c(0x4FC3F7), c(0xB388FF), c(0xFF8FB1))

private val maskenDaten = HashMap<Int, IntArray>()

/** Die Bildpunkte der Maske einer Figur (einmal gelesen und gemerkt). */
fun figurMaskeDaten(art: Int, nr: Int): IntArray = maskenDaten.getOrPut(art * 100 + nr) { pixelLesen(figurMaske(art, nr)) }

// ---------------------------------------------------------------------------
//  Figuren
// ---------------------------------------------------------------------------

private val masken = HashMap<Int, BufferedImage>()

/** Wo eine Figur bemalt werden darf: ihre Flächen als Deckkraft-Bild. */
fun figurMaske(art: Int, nr: Int): BufferedImage = masken.getOrPut(art * 100 + nr) {
    val b = BufferedImage(F_RASTER, F_RASTER, BufferedImage.TYPE_INT_ARGB)
    val g = b.createGraphics()
    schoen(g)
    g.translate(F_RASTER / 2.0, F_RASTER / 2.0); g.scale(F_PX, F_PX)
    g.figurUnten(art, nr, Color.BLACK)
    g.dispose()
    b
}

/** Eine Figur auf dem Blatt. Sie wird nie verändert, sondern durch eine neue ersetzt (wichtig fürs Rückgängig). */
class Figur(val id: Long, val art: Int, val nr: Int, val x: Double, val y: Double,
            val groesse: Double, val winkel: Double, val farbe: Color, val bemalung: BufferedImage?) {

    fun mit(x: Double = this.x, y: Double = this.y, groesse: Double = this.groesse,
            winkel: Double = this.winkel, bemalung: BufferedImage? = this.bemalung) =
        Figur(id, art, nr, x, y, groesse, winkel, farbe, bemalung)

    /** Figurmaße -> Blatt */
    fun lage(): AffineTransform {
        val t = AffineTransform.getTranslateInstance(x, y)
        t.rotate(winkel)
        t.scale(groesse / 64, groesse / 64)
        return t
    }

    /** Blatt -> Bildpunkte der Bemalung */
    fun zuRaster(): AffineTransform {
        val t = AffineTransform.getScaleInstance(F_PX, F_PX)
        t.translate(F_RAND, F_RAND)
        t.concatenate(lage().createInverse())
        return t
    }

    /** Ein Punkt der Figur (in Figurmaßen) auf dem Blatt. */
    fun ecke(lx: Double, ly: Double): Point2D = lage().transform(Point2D.Double(lx, ly), null)

    /** Liegt der Blattpunkt auf der Figur? [grob] macht das Anfassen mit der Hand leichter. */
    fun trifft(bx: Double, by: Double, grob: Boolean = false): Boolean {
        val p = zuRaster().transform(Point2D.Double(bx, by), null)
        if (grob && hypot(p.x - F_RASTER / 2, p.y - F_RASTER / 2) < 20 * F_PX) return true
        val px = p.x.toInt(); val py = p.y.toInt()
        if (px !in 0 until F_RASTER || py !in 0 until F_RASTER) return false
        return (figurMaskeDaten(art, nr)[py * F_RASTER + px] ushr 24) > 60
    }
}

/** Kleine Bewegung einer Figur beim Zeichnen: wackeln, wachsen, blinzeln. */
class Regung(val winkel: Double, val mass: Double, val augenZu: Boolean)

/** Die Abbildungen, mit denen ein Strich vervielfacht wird: 0 normal, 1 Spiegel, 2 Kaleidoskop. */
fun spiegelungen(modus: Int): List<AffineTransform> {
    val cx = BLATT_B / 2.0; val cy = BLATT_H / 2.0
    fun spiegel() = AffineTransform(-1.0, 0.0, 0.0, 1.0, 2 * cx, 0.0)
    return when (modus) {
        1 -> listOf(AffineTransform(), spiegel())
        2 -> (0 until 6).flatMap { k ->
            val dreh = AffineTransform.getRotateInstance(k * kotlin.math.PI / 3, cx, cy)
            listOf(dreh, AffineTransform(dreh).apply { concatenate(spiegel()) })
        }
        else -> listOf(AffineTransform())
    }
}

// ---------------------------------------------------------------------------

class Malbild {
    var grund = BufferedImage(MB, MH, BufferedImage.TYPE_INT_RGB)
        private set
    var farbe = BufferedImage(MB, MH, BufferedImage.TYPE_INT_ARGB)
        private set
    var figuren: List<Figur> = emptyList()
        private set
    private val strichEbene = BufferedImage(MB, MH, BufferedImage.TYPE_INT_ARGB)
    private var naechsteId = 1L

    var welt = 0
        private set
    /** true, sobald es etwas gibt, das noch nicht gespeichert wurde. */
    var geaendert = false

    private class Stand(val grund: BufferedImage, val farbe: BufferedImage, val figuren: List<Figur>, val welt: Int)
    private val zurueck = ArrayDeque<Stand>()
    private val vor = ArrayDeque<Stand>()

    init { maleWelt(0) }

    // ---- Hilfen -----------------------------------------------------------

    private fun stift(b: BufferedImage): Graphics2D {
        val g = b.createGraphics()
        schoen(g)
        g.scale(K, K)
        return g
    }

    private fun maleWelt(nr: Int) {
        grund = BufferedImage(MB, MH, BufferedImage.TYPE_INT_RGB)
        val g = stift(grund)
        g.welt(nr)
        g.dispose()
        welt = nr
    }

    /** Merkt sich den jetzigen Stand, bevor etwas verändert wird. */
    private fun merken() {
        zurueck.addLast(Stand(grund, farbe, figuren, welt))
        if (zurueck.size > MERKE_SCHRITTE) zurueck.removeFirst()
        vor.clear()
        geaendert = true
    }

    private fun setze(s: Stand) { grund = s.grund; farbe = s.farbe; figuren = s.figuren; welt = s.welt }

    fun rueckgaengig(): Boolean {
        val s = zurueck.removeLastOrNull() ?: return false
        vor.addLast(Stand(grund, farbe, figuren, welt))
        setze(s); geaendert = true
        return true
    }

    fun wiederholen(): Boolean {
        val s = vor.removeLastOrNull() ?: return false
        zurueck.addLast(Stand(grund, farbe, figuren, welt))
        setze(s); geaendert = true
        return true
    }

    // ---- Ganze Bilder -------------------------------------------------------

    fun setzeWelt(nr: Int) { merken(); maleWelt(nr) }

    fun leeren() {
        merken()
        farbe = BufferedImage(MB, MH, BufferedImage.TYPE_INT_ARGB)
        figuren = emptyList()
    }

    /** Papier und Figuren zusammen als ein fertiges Bild (zum Speichern und Drucken). */
    fun flach(): BufferedImage {
        val b = BufferedImage(MB, MH, BufferedImage.TYPE_INT_RGB)
        val g = b.createGraphics()
        g.drawImage(grund, 0, 0, null); g.drawImage(farbe, 0, 0, null)
        schoen(g)
        g.scale(K, K)
        for (f in figuren) maleFigur(g, f, null)
        g.dispose()
        return b
    }

    /** Zeichnet etwas direkt aufs Papier (zum Beispiel die Umrisse eines Ausmalbilds). */
    fun maleAufPapier(zeichner: (Graphics2D) -> Unit) {
        merken()
        farbe = bildKopie(farbe)
        val g = stift(farbe)
        zeichner(g)
        g.dispose()
    }

    /** Lädt ein gespeichertes Bild als neue Malgrundlage. */
    fun laden(bild: BufferedImage) {
        merken()
        maleWelt(0)
        figuren = emptyList()
        farbe = BufferedImage(MB, MH, BufferedImage.TYPE_INT_ARGB)
        val g = farbe.createGraphics()
        schoen(g)
        g.drawImage(bild, 0, 0, MB, MH, null)
        g.dispose()
        geaendert = false
    }

    /** Zeichnet das Bild in das Rechteck x, y, b, h der Oberfläche. */
    fun zeichne(g: Graphics2D, x: Int, y: Int, b: Int, h: Int, regung: (Figur) -> Regung? = { null }) {
        g.drawImage(grund, x, y, b, h, null)
        g.drawImage(farbe, x, y, b, h, null)
        if (strichAktiv && zielFigur == null) {
            val alt = g.composite
            g.composite = AlphaComposite.SrcOver.derive(strichAlpha)
            g.drawImage(strichEbene, x, y, b, h, null)
            g.composite = alt
        }
        val alt = g.transform
        g.translate(x, y)
        g.scale(b / BLATT_B.toDouble(), h / BLATT_H.toDouble())
        for (f in figuren) maleFigur(g, f, regung(f))
        g.transform = alt
    }

    /** Zeichnet eine Figur in Blattmaßen: Flächen, Bemalung, Umrisse. */
    fun maleFigur(g: Graphics2D, f: Figur, r: Regung?) {
        val alt = g.transform
        g.translate(f.x, f.y)
        g.rotate(f.winkel + (r?.winkel ?: 0.0))
        val s = f.groesse / 64 * (r?.mass ?: 1.0)
        g.scale(s, s)
        g.figurUnten(f.art, f.nr, f.farbe)
        val inFigur = AffineTransform.getTranslateInstance(-F_RAND, -F_RAND)
        inFigur.scale(1 / F_PX, 1 / F_PX)
        f.bemalung?.let { g.drawImage(it, inFigur, null) }
        val ebene = figurEbene
        if (strichAktiv && ebene != null && zielFigur?.id == f.id) {
            val vorher = g.composite
            g.composite = AlphaComposite.SrcOver.derive(strichAlpha)
            g.drawImage(ebene, inFigur, null)
            g.composite = vorher
        }
        g.figurOben(f.art, f.nr, r?.augenZu ?: false)
        g.transform = alt
    }

    // ---- Figuren verwalten ------------------------------------------------------

    /** Die oberste Figur unter dem Blattpunkt, oder -1. */
    fun figurBei(x: Double, y: Double, grob: Boolean = false): Int {
        for (i in figuren.indices.reversed()) if (figuren[i].trifft(x, y, grob)) return i
        return -1
    }

    fun figur(id: Long) = figuren.firstOrNull { it.id == id }

    fun neueFigur(art: Int, nr: Int, x: Double, y: Double, groesse: Double, farbton: Color): Figur {
        merken()
        val f = Figur(naechsteId++, art, nr, x, y, groesse, 0.0, farbton, null)
        figuren = figuren + f
        return f
    }

    /** Vor dem Verschieben oder Drehen aufrufen, damit "Zurück" den alten Platz kennt. */
    fun vorAenderung() = merken()

    fun setzeFigur(neu: Figur) { figuren = figuren.map { if (it.id == neu.id) neu else it } }

    fun nachVorn(id: Long) {
        val f = figur(id) ?: return
        figuren = figuren.filter { it.id != id } + f
    }

    fun entferneFigur(id: Long) { merken(); figuren = figuren.filter { it.id != id } }

    // ---- Malen mit Stiften --------------------------------------------------
    //  Werkzeugnummern wie in WERKZEUGE. Beginnt ein Strich auf einer Figur, wird
    //  die Figur bemalt (und nichts geht über ihren Rand), sonst das Papier.

    private var gs: Graphics2D? = null
    private var basis = AffineTransform()
    private var durchgaenge: List<AffineTransform> = listOf(AffineTransform())
    private var zielFigur: Figur? = null
    private var figurEbene: BufferedImage? = null
    private var art = 0
    private var muster = 0
    private var col: Color = Color.BLACK
    private var breite = 8.0
    private var pinselB = 8.0
    private var x1 = 0.0; private var y1 = 0.0          // letzter Punkt
    private var mx = 0.0; private var my = 0.0          // Mitte des letzten Stücks
    private var weg = 0.0                               // schon gemalte Strecke
    private var rest = 0.0                              // Abstand bis zum nächsten Stempel
    private var schritt = 0                             // Nummer des nächsten Stempels
    private var richtung = -kotlin.math.PI / 2                 // Malrichtung
    private var strichAlpha = 1f
    private var strichAktiv = false
    private val zufall: Random = Random.Default
    private var wuerfel: Random = Random.Default                      // wird je Durchgang gleich gestartet

    val maltGerade get() = gs != null

    fun strichStart(werkzeug: Int, x: Double, y: Double, farbton: Color, dicke: Double,
                    musterNr: Int = 0, spiegel: Int = 0) {
        merken()
        art = werkzeug
        muster = musterNr
        col = farbton
        breite = dicke * when (art) { 1 -> 2.2; 2 -> 1.6; 3 -> 1.5; 5 -> 1.4; W_RADIERER -> 2.4; else -> 1.0 }
        pinselB = breite
        strichAlpha = if (art == 3) 0.62f else 1f
        val fi = figurBei(x, y)
        if (fi >= 0) {
            val alt = figuren[fi]
            val bem = alt.bemalung?.let { bildKopie(it) } ?: BufferedImage(F_RASTER, F_RASTER, BufferedImage.TYPE_INT_ARGB)
            val neu = alt.mit(bemalung = bem)
            figuren = figuren.toMutableList().also { it[fi] = neu }
            zielFigur = neu
            durchgaenge = listOf(AffineTransform())
            val g: Graphics2D
            if (art == W_RADIERER) {
                g = bem.createGraphics(); g.composite = AlphaComposite.Clear
                figurEbene = null; strichAktiv = false
            } else {
                val ebene = BufferedImage(F_RASTER, F_RASTER, BufferedImage.TYPE_INT_ARGB)
                figurEbene = ebene
                g = ebene.createGraphics(); strichAktiv = true
            }
            schoen(g)
            g.transform(neu.zuRaster())
            gs = g
        } else {
            farbe = bildKopie(farbe)
            zielFigur = null; figurEbene = null
            durchgaenge = spiegelungen(spiegel)
            if (art == W_RADIERER) {
                gs = stift(farbe).also { it.composite = AlphaComposite.Clear }
                strichAktiv = false
            } else {
                bildLeeren(strichEbene)
                gs = stift(strichEbene)
                strichAktiv = true
            }
        }
        basis = gs!!.transform
        x1 = x; y1 = y; mx = x; my = y; weg = 0.0; rest = 0.0; schritt = 0; richtung = -kotlin.math.PI / 2
        // Pfoten und Fußspuren zeigen in Malrichtung – der erste Stempel wartet, bis sie bekannt ist.
        if (art == W_MUSTER && muster in 2..3) rest = 10.0
        stueck(x, y, x, y, x, y, true)
    }

    /** Malt bis zum neuen Punkt weiter; gibt die Bereiche zurück, die neu gezeichnet werden müssen. */
    fun strichWeiter(x: Double, y: Double): List<Rectangle2D> {
        if (gs == null) return emptyList()
        val d = hypot(x - x1, y - y1)
        if (d < 0.7) return emptyList()
        val nmx = (x1 + x) / 2; val nmy = (y1 + y) / 2
        if (art == 1) pinselB = pinselB * 0.7 + breite * (1.25 - min(d / 40.0, 0.65)) * 0.3
        stueck(mx, my, x1, y1, nmx, nmy)
        weg += d
        val b = bereiche(mx, my, x1, y1, nmx, nmy)
        x1 = x; y1 = y; mx = nmx; my = nmy
        return b
    }

    /** Die Sprühdose sprüht weiter, solange gedrückt wird – auch ohne Bewegung. */
    fun spruehen(): List<Rectangle2D> {
        if (gs == null || art != 4) return emptyList()
        stueck(x1, y1, x1, y1, x1, y1)
        return bereiche(x1, y1, x1, y1, x1, y1)
    }

    fun strichEnde() {
        val g = gs ?: return
        if (art == W_MUSTER && schritt == 0) rest = 0.0     // nur getippt: trotzdem ein Stempel
        stueck(mx, my, x1, y1, x1, y1)
        g.dispose()
        gs = null
        if (strichAktiv) {
            val f = zielFigur
            val ebene = figurEbene
            val gf = if (f != null) f.bemalung!!.createGraphics() else farbe.createGraphics()
            gf.composite = AlphaComposite.SrcOver.derive(strichAlpha)
            gf.drawImage(if (f != null && ebene != null) ebene else strichEbene, 0, 0, null)
            gf.dispose()
            strichAktiv = false
        }
        zielFigur = null; figurEbene = null
    }

    private fun bereiche(ax: Double, ay: Double, bx: Double, by: Double, cx: Double, cy: Double): List<Rectangle2D> {
        val rand = 8 + when (art) {
            4 -> (breite * 1.1 + 6) * 3.4
            6 -> breite * 1.6 + 24
            9 -> breite * 2 + 44
            W_MUSTER -> breite * 2 + 20
            1 -> breite * 1.4
            else -> breite
        }
        val l = min(ax, min(bx, cx)) - rand; val o = min(ay, min(by, cy)) - rand
        val r = max(ax, max(bx, cx)) + rand; val u = max(ay, max(by, cy)) + rand
        val feld = Rectangle2D.Double(l, o, r - l, u - o)
        return durchgaenge.map { it.createTransformedShape(feld).bounds2D }
    }

    /** Malt ein Kurvenstück von a nach b (c ist der Punkt, an dem die Kurve "zieht") – einmal je Spiegelung. */
    private fun stueck(ax: Double, ay: Double, cx: Double, cy: Double, bx: Double, by: Double, punkt: Boolean = false) {
        val g = gs ?: return
        if (hypot(bx - ax, by - ay) > 0.01) richtung = atan2(by - ay, bx - ax)
        val keim = zufall.nextLong(); val rest0 = rest; val schritt0 = schritt
        for (t in durchgaenge) {
            wuerfel = Random(keim); rest = rest0; schritt = schritt0
            g.transform = basis
            g.transform(t)
            maleStueck(g, ax, ay, cx, cy, bx, by, punkt)
        }
        g.transform = basis
        val f = zielFigur; val ebene = figurEbene
        if (f != null && ebene != null) {                // nichts über den Rand der Figur hinaus
            val gm = ebene.createGraphics()
            gm.composite = AlphaComposite.DstIn
            gm.drawImage(figurMaske(f.art, f.nr), 0, 0, null)
            gm.dispose()
        }
    }

    private fun maleStueck(g: Graphics2D, ax: Double, ay: Double, cx: Double, cy: Double,
                           bx: Double, by: Double, punkt: Boolean) {
        val kurve = QuadCurve2D.Double(ax, ay, cx, cy, bx, by)
        val z = wuerfel
        if (punkt && art in intArrayOf(0, 1, 3, 5, 6, W_RADIERER)) {
            g.color = if (art == 5) Color.getHSBColor(0f, 0.85f, 1f) else col
            g.fill(Ellipse2D.Double(ax - breite / 2, ay - breite / 2, breite, breite))
        }
        when (art) {
            0, 3, W_RADIERER -> { g.color = col; g.stroke = strich(breite.toFloat()); g.draw(kurve) }
            1 -> { g.color = col; g.stroke = strich(pinselB.toFloat()); g.draw(kurve) }
            5 -> {
                g.color = Color.getHSBColor(((weg / 420.0) % 1.0).toFloat(), 0.85f, 1f)
                g.stroke = strich(breite.toFloat()); g.draw(kurve)
            }
            6 -> {
                g.color = col; g.stroke = strich(breite.toFloat()); g.draw(kurve)
                entlang(ax, ay, bx, by, 13.0) { x, y ->
                    val gr = 2.5 + z.nextDouble() * 4 + breite * 0.15
                    val streu = breite * 1.6 + 14
                    g.color = GLITZER[z.nextInt(GLITZER.size)]
                    g.fill(stern(x + (z.nextDouble() - 0.5) * streu, y + (z.nextDouble() - 0.5) * streu, gr, gr * 0.4, 4))
                }
            }
            2 -> entlang(ax, ay, bx, by, max(1.0, breite * 0.22)) { x, y ->
                val n = (breite * breite * 0.06).toInt() + 4
                repeat(n) {
                    val a = z.nextDouble() * 2 * kotlin.math.PI
                    val r = sqrt(z.nextDouble()) * breite / 2
                    val s = 0.9 + z.nextDouble() * 1.3
                    g.color = Color(col.red, col.green, col.blue, 110 + z.nextInt(120))
                    g.fill(Rectangle2D.Double(x + r * cos(a), y + r * sin(a), s, s))
                }
            }
            4 -> {
                val sigma = breite * 1.1 + 6
                g.color = Color(col.red, col.green, col.blue, 175)
                repeat((breite * 3).toInt() + 14) {
                    val r = 0.5 + z.nextDouble() * 0.9
                    g.fill(Ellipse2D.Double(bx + z.nextGaussian() * sigma - r, by + z.nextGaussian() * sigma - r, r * 2, r * 2))
                }
            }
            9 -> entlang(ax, ay, bx, by, 26.0 + breite) { x, y ->
                val gr = 7 + z.nextDouble() * 7 + breite * 0.5
                val streu = breite * 0.8 + 12
                val px = x + (z.nextDouble() - 0.5) * streu
                val py = y + (z.nextDouble() - 0.5) * streu
                g.color = ZAUBER[z.nextInt(ZAUBER.size)]
                when (z.nextInt(3)) {
                    0 -> g.fill(stern(px, py, gr, gr * 0.45, 5))
                    1 -> g.fill(herz(px, py, gr * 0.8))
                    else -> g.fill(Ellipse2D.Double(px - gr * 0.6, py - gr * 0.6, gr * 1.2, gr * 1.2))
                }
                g.color = c(0xFFF59D)
                repeat(3) {
                    val a = z.nextDouble() * 2 * kotlin.math.PI
                    val r = 1.0 + z.nextDouble() * 1.4
                    g.fill(Ellipse2D.Double(px + gr * 1.7 * cos(a) - r, py + gr * 1.7 * sin(a) - r, r * 2, r * 2))
                }
            }
            W_MUSTER -> {
                val s = breite * 0.9 + 7
                entlang(ax, ay, bx, by, s * 2.3) { x, y ->
                    g.color = col
                    g.musterStempel(muster, x, y, s, richtung, schritt)
                    schritt++
                }
            }
        }
    }

    /** Ruft [tun] in gleichmäßigen Abständen entlang der Strecke a–b auf. */
    private inline fun entlang(ax: Double, ay: Double, bx: Double, by: Double, abstand: Double, tun: (Double, Double) -> Unit) {
        val d = hypot(bx - ax, by - ay)
        var pos = rest
        while (pos <= d) {
            val t = if (d == 0.0) 0.0 else pos / d
            tun(ax + (bx - ax) * t, ay + (by - ay) * t)
            pos += abstand
        }
        rest = pos - d
    }

    // ---- Fülleimer ------------------------------------------------------------

    /**
     * Sucht die zusammenhängende, gleichfarbige Fläche um den Startpunkt und gibt sie als Maske zurück
     * (um 2 Punkte vergrößert, damit an den Rändern kein heller Saum bleibt).
     * [erlaubt] begrenzt die Suche auf deckende Punkte eines zweiten Bildes (die Maske einer Figur).
     */
    private fun flut(pix: IntArray, b: Int, h: Int, px: Int, py: Int, erlaubt: IntArray?): ByteArray {
        val z = pix[py * b + px]
        val zr = (z shr 16) and 255; val zg = (z shr 8) and 255; val zb = z and 255
        val maske = ByteArray(b * h)
        fun frei(i: Int): Boolean {
            if (maske[i].toInt() != 0) return false
            if (erlaubt != null && (erlaubt[i] ushr 24) <= 60) return false
            val p = pix[i]
            return abs(((p shr 16) and 255) - zr) + abs(((p shr 8) and 255) - zg) + abs((p and 255) - zb) <= 54
        }
        var stapel = IntArray(4096)
        var hoehe = 0
        fun lege(i: Int) {
            if (hoehe == stapel.size) stapel = stapel.copyOf(hoehe * 2)
            stapel[hoehe++] = i
        }
        lege(py * b + px)
        while (hoehe > 0) {
            val i = stapel[--hoehe]
            if (!frei(i)) continue
            val zeile = i / b
            val anfang = zeile * b
            var l = i; while (l > anfang && frei(l - 1)) l--
            var r = i; while (r < anfang + b - 1 && frei(r + 1)) r++
            for (j in l..r) maske[j] = 1
            for (nachbar in intArrayOf(zeile - 1, zeile + 1)) {
                if (nachbar < 0 || nachbar >= h) continue
                val versatz = (nachbar - zeile) * b
                var inLauf = false
                for (j in l..r) {
                    val f = frei(j + versatz)
                    if (f && !inLauf) lege(j + versatz)
                    inLauf = f
                }
            }
        }
        val breit = ByteArray(b * h)
        for (zy in 0 until h) for (zx in 0 until b) if (maske[zy * b + zx].toInt() != 0)
            for (dx in max(0, zx - 2)..min(b - 1, zx + 2)) breit[zy * b + dx] = 1
        val fertig = ByteArray(b * h)
        for (zy in 0 until h) for (zx in 0 until b) if (breit[zy * b + zx].toInt() != 0)
            for (dy in max(0, zy - 2)..min(h - 1, zy + 2))
                if (erlaubt == null || (erlaubt[dy * b + zx] ushr 24) > 0) fertig[dy * b + zx] = 1
        return fertig
    }

    /** Füllt die Fläche unter dem Punkt: auf einer Figur deren Feld, sonst das Papier. */
    fun fuellen(x: Double, y: Double, farbton: Color): Boolean {
        val argb = farbton.rgb or (0xFF shl 24)
        val fi = figurBei(x, y)
        if (fi >= 0) {
            val f = figuren[fi]
            val bild = BufferedImage(F_RASTER, F_RASTER, BufferedImage.TYPE_INT_ARGB)
            val g = bild.createGraphics()
            schoen(g)
            val gerade = g.transform
            g.translate(F_RASTER / 2.0, F_RASTER / 2.0); g.scale(F_PX, F_PX)
            val inFigur = g.transform
            g.figurUnten(f.art, f.nr, f.farbe)
            g.transform = gerade
            f.bemalung?.let { g.drawImage(it, 0, 0, null) }
            g.transform = inFigur
            g.figurOben(f.art, f.nr, false)
            g.dispose()
            val p = f.zuRaster().transform(Point2D.Double(x, y), null)
            val px = p.x.toInt().coerceIn(0, F_RASTER - 1); val py = p.y.toInt().coerceIn(0, F_RASTER - 1)
            val flaeche = flut(pixelLesen(bild), F_RASTER, F_RASTER, px, py, figurMaskeDaten(f.art, f.nr))
            merken()
            val bem = f.bemalung?.let { bildKopie(it) } ?: BufferedImage(F_RASTER, F_RASTER, BufferedImage.TYPE_INT_ARGB)
            val ziel = pixelLesen(bem)
            for (i in flaeche.indices) if (flaeche[i].toInt() != 0) ziel[i] = argb
            pixelSchreiben(bem, ziel)
            figuren = figuren.toMutableList().also { it[fi] = f.mit(bemalung = bem) }
            return true
        }
        val px = (x * K).toInt(); val py = (y * K).toInt()
        if (px !in 0 until MB || py !in 0 until MH) return false
        val papier = BufferedImage(MB, MH, BufferedImage.TYPE_INT_RGB)
        val g = papier.createGraphics()
        g.drawImage(grund, 0, 0, null); g.drawImage(farbe, 0, 0, null)
        g.dispose()
        val flaeche = flut(pixelLesen(papier), MB, MH, px, py, null)
        merken()
        farbe = bildKopie(farbe)
        val ziel = pixelLesen(farbe)
        for (i in flaeche.indices) if (flaeche[i].toInt() != 0) ziel[i] = argb
        pixelSchreiben(farbe, ziel)
        return true
    }
}
