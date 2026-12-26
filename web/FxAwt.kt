// Farbenfreunde (Android/Web) – Farben, Striche, Schrift, Bilder und das Zeichnen selbst.
//
// Nachbau der benutzten Teile von java.awt auf der Zeichenfläche des Browsers (Canvas),
// die auch in der Android-App das Bild liefert. Namen und Verhalten wie im Original.

package fx.awt

import fx.awt.geom.AffineTransform
import fx.awt.geom.Area
import fx.awt.geom.BEWEGE
import fx.awt.geom.FertigeForm
import fx.awt.geom.KUBIK
import fx.awt.geom.LINIE
import fx.awt.geom.QUAD
import fx.awt.geom.Rectangle2D
import fx.awt.geom.Umriss
import fx.awt.image.BufferedImage
import kotlin.math.PI
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.floor
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt
import kotlin.math.sin

interface Shape {
    fun umriss(): Umriss
    fun contains(x: Double, y: Double): Boolean
    val bounds2D: Rectangle2D
}

interface Paint
interface Composite

class Color(val red: Int, val green: Int, val blue: Int, val alpha: Int = 255) : Paint {
    constructor(argb: Int) : this((argb shr 16) and 255, (argb shr 8) and 255, argb and 255, 255)

    val rgb: Int get() = (alpha shl 24) or (red shl 16) or (green shl 8) or blue
    internal val css: String = if (alpha >= 255) "rgb($red,$green,$blue)" else "rgba($red,$green,$blue,${alpha / 255.0})"

    companion object {
        val WHITE = Color(255, 255, 255)
        val BLACK = Color(0, 0, 0)
        val RED = Color(255, 0, 0)

        /** Farbton, Sättigung, Helligkeit (je 0 bis 1) – wie Color.getHSBColor in Java. */
        fun getHSBColor(h: Float, s: Float, b: Float): Color {
            if (s == 0f) { val v = (b * 255 + 0.5f).toInt(); return Color(v, v, v) }
            val hh = (h - floor(h)) * 6f
            val f = hh - floor(hh)
            val p = b * (1 - s); val q = b * (1 - s * f); val t = b * (1 - s * (1 - f))
            val (r, g, bl) = when (hh.toInt()) {
                0 -> Triple(b, t, p); 1 -> Triple(q, b, p); 2 -> Triple(p, b, t)
                3 -> Triple(p, q, b); 4 -> Triple(t, p, b); else -> Triple(b, p, q)
            }
            return Color((r * 255 + 0.5f).toInt(), (g * 255 + 0.5f).toInt(), (bl * 255 + 0.5f).toInt())
        }
    }
}

class GradientPaint(val x1: Float, val y1: Float, val c1: Color, val x2: Float, val y2: Float, val c2: Color) : Paint

class LinearGradientPaint(val x1: Float, val y1: Float, val x2: Float, val y2: Float,
                          val anteile: FloatArray, val farben: Array<Color>) : Paint

class Font(val name: String, val style: Int, val size: Int) {
    internal val css: String get() =
        (if (style == BOLD) "bold " else "") + size + "px " + (if (name == SANS_SERIF) "sans-serif" else "\"$name\", sans-serif")

    companion object {
        const val PLAIN = 0
        const val BOLD = 1
        const val SANS_SERIF = "SansSerif"
    }
}

class FontMetrics(private val g: Graphics2D) {
    fun stringWidth(s: String): Int = g.textBreite(s)
}

class AlphaComposite(val regel: Int, val alpha: Float) : Composite {
    fun derive(a: Float) = AlphaComposite(regel, a)

    companion object {
        val SrcOver = AlphaComposite(0, 1f)
        val Clear = AlphaComposite(1, 1f)      // löscht, wo gezeichnet wird
        val DstIn = AlphaComposite(2, 1f)      // behält nur, was unter dem Gezeichneten liegt
    }
}

object RenderingHints {
    const val KEY_ANTIALIASING = 1
    const val KEY_TEXT_ANTIALIASING = 2
    const val KEY_STROKE_CONTROL = 3
    const val KEY_INTERPOLATION = 4
    const val KEY_RENDERING = 5
    const val VALUE_ANTIALIAS_ON = 1
    const val VALUE_TEXT_ANTIALIAS_ON = 1
    const val VALUE_STROKE_PURE = 1
    const val VALUE_INTERPOLATION_BILINEAR = 1
    const val VALUE_RENDER_QUALITY = 1
}

class Rectangle(var x: Int, var y: Int, var width: Int, var height: Int) {
    val isEmpty get() = width <= 0 || height <= 0
    fun contains(r: Rectangle) = !r.isEmpty && r.x >= x && r.y >= y && r.x + r.width <= x + width && r.y + r.height <= y + height
    fun intersection(r: Rectangle): Rectangle {
        val l = max(x, r.x); val o = max(y, r.y)
        val re = min(x + width, r.x + r.width); val u = min(y + height, r.y + r.height)
        return Rectangle(l, o, re - l, u - o)
    }
}

class BasicStroke(val lineWidth: Float, val cap: Int = CAP_SQUARE, val join: Int = JOIN_MITER,
                  val miter: Float = 10f, val dash: FloatArray? = null, val phase: Float = 0f) {

    /** Die Fläche, die ein dicker Strich entlang der Form bedeckt (mit runden Enden). */
    fun createStrokedShape(s: Shape): Shape {
        val u = Umriss()
        val r = lineWidth / 2.0
        for (zug in s.umriss().zuege()) {
            val n = zug.size / 2
            if (n < 2) continue
            val lx = ArrayList<Double>(); val ly = ArrayList<Double>(); val rx = ArrayList<Double>(); val ry = ArrayList<Double>()
            for (i in 0 until n) {
                val a = max(0, i - 1); val b = min(n - 1, i + 1)
                val dx = zug[b * 2] - zug[a * 2]; val dy = zug[b * 2 + 1] - zug[a * 2 + 1]
                val l = max(1e-9, hypot(dx, dy))
                val nx = -dy / l * r; val ny = dx / l * r
                lx.add(zug[i * 2] + nx); ly.add(zug[i * 2 + 1] + ny)
                rx.add(zug[i * 2] - nx); ry.add(zug[i * 2 + 1] - ny)
            }
            u.bewege(lx[0], ly[0])
            for (i in 1 until n) u.linie(lx[i], ly[i])
            // rundes Ende, zurück auf der anderen Seite, rundes Ende am Anfang
            val ex = zug[(n - 1) * 2]; val ey = zug[(n - 1) * 2 + 1]
            val w1 = atan2(ly[n - 1] - ey, lx[n - 1] - ex)
            for (k in 1..7) u.linie(ex + r * cos(w1 - PI * k / 8), ey + r * sin(w1 - PI * k / 8))
            for (i in n - 1 downTo 0) u.linie(rx[i], ry[i])
            val ax = zug[0]; val ay = zug[1]
            val w0 = atan2(ry[0] - ay, rx[0] - ax)
            for (k in 1..7) u.linie(ax + r * cos(w0 - PI * k / 8), ay + r * sin(w0 - PI * k / 8))
            u.zu()
        }
        return FertigeForm(u)
    }

    companion object {
        const val CAP_BUTT = 0
        const val CAP_ROUND = 1
        const val CAP_SQUARE = 2
        const val JOIN_MITER = 0
        const val JOIN_ROUND = 1
        const val JOIN_BEVEL = 2
    }
}

/** Gemerkter Ausschnitt, damit "alt = g.clip … g.clip = alt" wie in Java funktioniert. */
private class ClipMarke(val liste: List<dynamic>) : Shape {
    override fun umriss() = Umriss()
    override fun contains(x: Double, y: Double) = false
    override val bounds2D: Rectangle2D get() = Rectangle2D.Double()
}

/**
 * Zeichnet auf eine Canvas-Fläche. [ctx] ist deren 2D-Kontext; [grund] die Verschiebung, mit der begonnen wird
 * (auf dem Bildschirm die Vergrößerung für scharfe Darstellung); [grundAusschnitt] begrenzt alles Zeichnen.
 */
class Graphics2D(private val ctx: dynamic, grund: AffineTransform? = null, grundAusschnitt: Rectangle? = null) {
    private var t = if (grund != null) AffineTransform(grund) else AffineTransform()
    private var clips = ArrayList<dynamic>()
    private var gesichert = 0
    private var entsorgt = false

    var paint: Paint = Color.BLACK
    var color: Color = Color.BLACK
        set(wert) { field = wert; paint = wert }
    var stroke: BasicStroke = BasicStroke(1f)
    var font: Font = Font(Font.SANS_SERIF, Font.PLAIN, 12)
    var composite: Composite = AlphaComposite.SrcOver
    val fontMetrics: FontMetrics get() = FontMetrics(this)

    init {
        ctx.save(); gesichert++
        if (grundAusschnitt != null) {
            // auf ganze Bildpunkte abgerundet, sonst bleiben an den Rändern hauchdünne Kanten stehen
            val a = grundAusschnitt
            val l = kotlin.math.floor(a.x * t.m00 + t.m02); val o = kotlin.math.floor(a.y * t.m11 + t.m12)
            val r = kotlin.math.ceil((a.x + a.width) * t.m00 + t.m02); val u = kotlin.math.ceil((a.y + a.height) * t.m11 + t.m12)
            ctx.setTransform(1, 0, 0, 1, 0, 0)
            ctx.beginPath()
            ctx.rect(l, o, r - l, u - o)
            ctx.clip()
        }
        ctx.save(); gesichert++
        setzeT()
    }

    fun dispose() {
        if (entsorgt) return
        entsorgt = true
        while (gesichert > 0) { ctx.restore(); gesichert-- }
    }

    fun setRenderingHint(schluessel: Int, wert: Int) {}

    // ---- Verschiebung -----------------------------------------------------------

    private fun setzeT() { ctx.setTransform(t.m00, t.m10, t.m01, t.m11, t.m02, t.m12) }

    var transform: AffineTransform
        get() = AffineTransform(t)
        set(wert) { t = AffineTransform(wert); setzeT() }

    fun transform(a: AffineTransform) { t.concatenate(a); setzeT() }
    fun translate(x: Double, y: Double) { t.translate(x, y); setzeT() }
    fun translate(x: Int, y: Int) = translate(x.toDouble(), y.toDouble())
    fun rotate(w: Double) { t.rotate(w); setzeT() }
    fun scale(sx: Double, sy: Double) { t.scale(sx, sy); setzeT() }

    // ---- Ausschnitt ---------------------------------------------------------------

    private fun nativ(u: Umriss, mitT: AffineTransform? = null): dynamic {
        val p: dynamic = js("new Path2D()")
        val z = if (mitT != null) u.verschoben(mitT).zahlen else u.zahlen
        var i = 0
        for (art in u.arten) {
            when (art) {
                BEWEGE -> { p.moveTo(z[i], z[i + 1]); i += 2 }
                LINIE -> { p.lineTo(z[i], z[i + 1]); i += 2 }
                QUAD -> { p.quadraticCurveTo(z[i], z[i + 1], z[i + 2], z[i + 3]); i += 4 }
                KUBIK -> { p.bezierCurveTo(z[i], z[i + 1], z[i + 2], z[i + 3], z[i + 4], z[i + 5]); i += 6 }
                else -> p.closePath()
            }
        }
        return p
    }

    private fun wendeClipsAn() {
        ctx.restore(); ctx.save()                      // zurück zum Stand ohne eigene Ausschnitte
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        for (c in clips) ctx.clip(c)
        setzeT()
    }

    /** Schränkt das Zeichnen zusätzlich auf die Form ein. */
    fun clip(s: Shape) {
        val p = nativ(s.umriss(), t)                   // in Gerätepunkten gemerkt
        clips.add(p)
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.clip(p)
        setzeT()
    }

    var clip: Shape?
        get() = ClipMarke(ArrayList(clips))
        set(wert) {
            clips = ArrayList()
            if (wert is ClipMarke) clips.addAll(wert.liste)
            wendeClipsAn()
            if (wert != null && wert !is ClipMarke) clip(wert)
        }

    // ---- Farbe, Strich, Deckkraft ---------------------------------------------------

    private fun stil(): dynamic {
        val p = paint
        return when (p) {
            is Color -> p.css
            is GradientPaint -> {
                val g = ctx.createLinearGradient(p.x1, p.y1, p.x2, p.y2)
                g.addColorStop(0, p.c1.css); g.addColorStop(1, p.c2.css)
                g
            }
            is LinearGradientPaint -> {
                val g = ctx.createLinearGradient(p.x1, p.y1, p.x2, p.y2)
                for (i in p.farben.indices) g.addColorStop(p.anteile[i], p.farben[i].css)
                g
            }
            else -> "#000"
        }
    }

    /** Stellt Farbe und Mischart ein; gibt zurück, ob überhaupt etwas zu sehen wäre. */
    private fun bereite(fuellen: Boolean) {
        val c = composite as AlphaComposite
        when (c.regel) {
            1 -> { ctx.globalCompositeOperation = "destination-out"; ctx.globalAlpha = 1 }
            2 -> { ctx.globalCompositeOperation = "destination-in"; ctx.globalAlpha = 1 }
            else -> { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = c.alpha }
        }
        val s = if (c.regel == 1) "#000" else stil()
        if (fuellen) ctx.fillStyle = s
        else {
            ctx.strokeStyle = s
            ctx.lineWidth = stroke.lineWidth
            ctx.lineCap = when (stroke.cap) { BasicStroke.CAP_ROUND -> "round"; BasicStroke.CAP_BUTT -> "butt"; else -> "square" }
            ctx.lineJoin = when (stroke.join) { BasicStroke.JOIN_ROUND -> "round"; BasicStroke.JOIN_BEVEL -> "bevel"; else -> "miter" }
            val d = stroke.dash
            if (d != null) { ctx.setLineDash(d.toTypedArray()); ctx.lineDashOffset = stroke.phase } else ctx.setLineDash(arrayOf<Float>())
        }
    }

    // ---- Formen ------------------------------------------------------------------------

    /** Ein riesiges Rechteck plus die Form: mit der Regel "gerade/ungerade" ist das alles außerhalb der Form. */
    private fun aussen(s: Shape): dynamic {
        val p = nativ(s.umriss())
        p.rect(-100000, -100000, 200000, 200000)
        return p
    }

    fun fill(s: Shape) {
        bereite(true)
        if (s !is Area) { ctx.fill(nativ(s.umriss()), "nonzero"); return }
        // Vereinigung: jeden Teil nur dort füllen, wo noch kein früherer Teil liegt – so wird nichts doppelt gemalt
        for ((i, teil) in s.teile.withIndex()) {
            ctx.save()
            for (j in 0 until i) ctx.clip(aussen(s.teile[j]), "evenodd")
            for (loch in s.loecher) ctx.clip(aussen(loch), "evenodd")
            ctx.fill(nativ(teil.umriss()), "nonzero")
            ctx.restore()
        }
    }

    fun draw(s: Shape) {
        bereite(false)
        if (s !is Area) { ctx.stroke(nativ(s.umriss())); return }
        // Umriss der Vereinigung: von jedem Teil nur das Stück, das außerhalb aller anderen liegt
        for ((i, teil) in s.teile.withIndex()) {
            ctx.save()
            for ((j, anderer) in s.teile.withIndex()) if (j != i) ctx.clip(aussen(anderer), "evenodd")
            for (loch in s.loecher) ctx.clip(aussen(loch), "evenodd")
            ctx.stroke(nativ(teil.umriss()))
            ctx.restore()
        }
        for (loch in s.loecher) {                         // Rand eines Lochs: nur innerhalb der Fläche
            ctx.save()
            val innen: dynamic = js("new Path2D()")
            for (teil in s.teile) innen.addPath(nativ(teil.umriss()))
            ctx.clip(innen, "nonzero")
            ctx.stroke(nativ(loch.umriss()))
            ctx.restore()
        }
    }

    fun fillRect(x: Int, y: Int, b: Int, h: Int) { bereite(true); ctx.fillRect(x, y, b, h) }

    // ---- Bilder --------------------------------------------------------------------------

    fun drawImage(b: BufferedImage, x: Int, y: Int, beobachter: Any?): Boolean {
        bereite(true); ctx.drawImage(b.canvas, x, y); return true
    }

    fun drawImage(b: BufferedImage, x: Int, y: Int, breite: Int, hoehe: Int, beobachter: Any?): Boolean {
        bereite(true); ctx.drawImage(b.canvas, x, y, breite, hoehe); return true
    }

    fun drawImage(b: BufferedImage, lage: AffineTransform, beobachter: Any?): Boolean {
        bereite(true)
        val m = AffineTransform(t)
        m.concatenate(lage)
        ctx.setTransform(m.m00, m.m10, m.m01, m.m11, m.m02, m.m12)
        ctx.drawImage(b.canvas, 0, 0)
        setzeT()
        return true
    }

    // ---- Schrift ----------------------------------------------------------------------------

    internal fun textBreite(s: String): Int {
        ctx.font = font.css
        return (ctx.measureText(s).width as Double).roundToInt()
    }

    fun drawString(s: String, x: Float, y: Float) {
        bereite(true)
        ctx.font = font.css
        ctx.fillText(s, x, y)
    }
}
