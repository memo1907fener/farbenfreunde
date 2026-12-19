// Farbenfreunde (Android/Web) – Formen und Verschiebungen.
//
// Unter Windows zeichnet die App mit den Java-Klassen java.awt.geom.*. Auf dem Handy gibt es die nicht.
// Diese Datei baut die benutzten Klassen mit denselben Namen und demselben Verhalten nach; beim Bauen
// der Handy-Fassung wird im gemeinsamen Quelltext nur "java.awt" durch "fx.awt" ersetzt.

package fx.awt.geom

import fx.awt.Shape
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.ceil
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin
import kotlin.math.tan

typealias D = kotlin.Double

const val BEWEGE = 0
const val LINIE = 1
const val QUAD = 2
const val KUBIK = 3
const val ZU = 4

/** Der Umriss einer Form als Folge von Schritten (bewege, Linie, Kurven, schließen) mit ihren Zahlen. */
class Umriss {
    val arten = ArrayList<Int>()
    val zahlen = ArrayList<D>()

    fun bewege(x: D, y: D) { arten.add(BEWEGE); zahlen.add(x); zahlen.add(y) }
    fun linie(x: D, y: D) { arten.add(LINIE); zahlen.add(x); zahlen.add(y) }
    fun quad(cx: D, cy: D, x: D, y: D) { arten.add(QUAD); zahlen.add(cx); zahlen.add(cy); zahlen.add(x); zahlen.add(y) }
    fun kubik(ax: D, ay: D, bx: D, by: D, x: D, y: D) {
        arten.add(KUBIK); zahlen.add(ax); zahlen.add(ay); zahlen.add(bx); zahlen.add(by); zahlen.add(x); zahlen.add(y)
    }
    fun zu() { arten.add(ZU) }

    /** Ein Bogen einer Ellipse; Winkel in Grad, gegen den Uhrzeigersinn wie in Java. */
    fun bogen(cx: D, cy: D, rx: D, ry: D, start: D, weite: D, verbinden: Boolean) {
        val n = max(1, ceil(abs(weite) / 90.0).toInt())
        val schritt = weite / n * PI / 180
        var a = start * PI / 180
        val x0 = cx + rx * cos(a); val y0 = cy - ry * sin(a)
        if (verbinden) linie(x0, y0) else bewege(x0, y0)
        val k = 4.0 / 3.0 * tan(schritt / 4)
        for (i in 0 until n) {
            val b = a + schritt
            val ax = cx + rx * cos(a); val ay = cy - ry * sin(a)
            val bx = cx + rx * cos(b); val by = cy - ry * sin(b)
            kubik(ax - k * rx * sin(a), ay - k * ry * cos(a), bx + k * rx * sin(b), by + k * ry * cos(b), bx, by)
            a = b
        }
    }

    fun verschoben(t: AffineTransform): Umriss {
        val u = Umriss()
        u.arten.addAll(arten)
        var i = 0
        while (i < zahlen.size) {
            val x = zahlen[i]; val y = zahlen[i + 1]
            u.zahlen.add(t.m00 * x + t.m01 * y + t.m02)
            u.zahlen.add(t.m10 * x + t.m11 * y + t.m12)
            i += 2
        }
        return u
    }

    /** Alle Kurven in kurze gerade Stücke zerlegt: eine Liste von Linienzügen (x, y, x, y, …). */
    fun zuege(): List<ArrayList<D>> {
        val alle = ArrayList<ArrayList<D>>()
        var zug = ArrayList<D>()
        var i = 0
        var x = 0.0; var y = 0.0
        for (art in arten) {
            when (art) {
                BEWEGE -> {
                    if (zug.size >= 4) alle.add(zug)
                    zug = ArrayList()
                    x = zahlen[i]; y = zahlen[i + 1]; i += 2
                    zug.add(x); zug.add(y)
                }
                LINIE -> { x = zahlen[i]; y = zahlen[i + 1]; i += 2; zug.add(x); zug.add(y) }
                QUAD -> {
                    val cx = zahlen[i]; val cy = zahlen[i + 1]; val ex = zahlen[i + 2]; val ey = zahlen[i + 3]; i += 4
                    for (k in 1..10) {
                        val t = k / 10.0; val s = 1 - t
                        zug.add(s * s * x + 2 * s * t * cx + t * t * ex); zug.add(s * s * y + 2 * s * t * cy + t * t * ey)
                    }
                    x = ex; y = ey
                }
                KUBIK -> {
                    val ax = zahlen[i]; val ay = zahlen[i + 1]; val bx = zahlen[i + 2]; val by = zahlen[i + 3]
                    val ex = zahlen[i + 4]; val ey = zahlen[i + 5]; i += 6
                    for (k in 1..12) {
                        val t = k / 12.0; val s = 1 - t
                        zug.add(s * s * s * x + 3 * s * s * t * ax + 3 * s * t * t * bx + t * t * t * ex)
                        zug.add(s * s * s * y + 3 * s * s * t * ay + 3 * s * t * t * by + t * t * t * ey)
                    }
                    x = ex; y = ey
                }
                else -> if (zug.size >= 2) { x = zug[0]; y = zug[1] }
            }
        }
        if (zug.size >= 4) alle.add(zug)
        return alle
    }
}

/** Grundlage aller Formen: enthält-Prüfung und Grenzen werden aus dem Umriss berechnet. */
abstract class Form : Shape {
    override fun contains(x: D, y: D): Boolean {
        var windung = 0                      // wie oft der Umriss den Punkt umläuft
        for (zug in umriss().zuege()) {
            val n = zug.size / 2
            for (i in 0 until n) {
                val x1 = zug[i * 2]; val y1 = zug[i * 2 + 1]
                val j = (i + 1) % n
                val x2 = zug[j * 2]; val y2 = zug[j * 2 + 1]
                if (y1 <= y) {
                    if (y2 > y && (x2 - x1) * (y - y1) - (x - x1) * (y2 - y1) > 0) windung++
                } else if (y2 <= y && (x2 - x1) * (y - y1) - (x - x1) * (y2 - y1) < 0) windung--
            }
        }
        return windung != 0
    }

    override val bounds2D: Rectangle2D
        get() {
            var l = D.MAX_VALUE; var o = D.MAX_VALUE; var r = -D.MAX_VALUE; var u = -D.MAX_VALUE
            for (zug in umriss().zuege()) {
                var i = 0
                while (i < zug.size) { l = min(l, zug[i]); r = max(r, zug[i]); o = min(o, zug[i + 1]); u = max(u, zug[i + 1]); i += 2 }
            }
            return if (l > r) Rectangle2D.Double() else Rectangle2D.Double(l, o, r - l, u - o)
        }
}

open class Point2D(var x: D, var y: D) {
    class Double(x: D, y: D) : Point2D(x, y)
}

open class Path2D : Form() {
    internal val u = Umriss()
    override fun umriss() = u
    fun moveTo(x: D, y: D) = u.bewege(x, y)
    fun lineTo(x: D, y: D) = u.linie(x, y)
    fun quadTo(cx: D, cy: D, x: D, y: D) = u.quad(cx, cy, x, y)
    fun curveTo(ax: D, ay: D, bx: D, by: D, x: D, y: D) = u.kubik(ax, ay, bx, by, x, y)
    fun closePath() = u.zu()

    class Double : Path2D()
}

open class Rectangle2D(var x: D, var y: D, var width: D, var height: D) : Form() {
    val centerX get() = x + width / 2
    val centerY get() = y + height / 2
    override fun umriss(): Umriss {
        val u = Umriss()
        u.bewege(x, y); u.linie(x + width, y); u.linie(x + width, y + height); u.linie(x, y + height); u.zu()
        return u
    }
    override fun contains(x: D, y: D) = x >= this.x && x < this.x + width && y >= this.y && y < this.y + height
    override val bounds2D: Rectangle2D get() = Double(x, y, width, height)

    class Double(x: D, y: D, width: D, height: D) : Rectangle2D(x, y, width, height) {
        constructor() : this(0.0, 0.0, 0.0, 0.0)
    }
}

open class RoundRectangle2D(val x: D, val y: D, val width: D, val height: D, val arcWidth: D, val arcHeight: D) : Form() {
    override fun umriss(): Umriss {
        val rx = min(arcWidth / 2, width / 2); val ry = min(arcHeight / 2, height / 2)
        val u = Umriss()
        if (rx <= 0 || ry <= 0) {
            u.bewege(x, y); u.linie(x + width, y); u.linie(x + width, y + height); u.linie(x, y + height); u.zu()
            return u
        }
        // im Uhrzeigersinn, beginnend oben links nach der Rundung
        u.bewege(x + rx, y)
        u.linie(x + width - rx, y)
        u.bogen(x + width - rx, y + ry, rx, ry, 90.0, -90.0, true)
        u.linie(x + width, y + height - ry)
        u.bogen(x + width - rx, y + height - ry, rx, ry, 0.0, -90.0, true)
        u.linie(x + rx, y + height)
        u.bogen(x + rx, y + height - ry, rx, ry, 270.0, -90.0, true)
        u.linie(x, y + ry)
        u.bogen(x + rx, y + ry, rx, ry, 180.0, -90.0, true)
        u.zu()
        return u
    }

    class Double(x: D, y: D, width: D, height: D, arcWidth: D, arcHeight: D) : RoundRectangle2D(x, y, width, height, arcWidth, arcHeight)
}

open class Ellipse2D(val x: D, val y: D, val width: D, val height: D) : Form() {
    override fun umriss(): Umriss {
        val u = Umriss()
        u.bogen(x + width / 2, y + height / 2, width / 2, height / 2, 0.0, -360.0, false)
        u.zu()
        return u
    }
    override fun contains(x: D, y: D): Boolean {
        if (width <= 0 || height <= 0) return false
        val dx = (x - (this.x + width / 2)) / (width / 2); val dy = (y - (this.y + height / 2)) / (height / 2)
        return dx * dx + dy * dy <= 1
    }

    class Double(x: D, y: D, width: D, height: D) : Ellipse2D(x, y, width, height)
}

open class Line2D(val x1: D, val y1: D, val x2: D, val y2: D) : Form() {
    override fun umriss(): Umriss { val u = Umriss(); u.bewege(x1, y1); u.linie(x2, y2); return u }
    override fun contains(x: D, y: D) = false

    class Double(x1: D, y1: D, x2: D, y2: D) : Line2D(x1, y1, x2, y2)
}

open class Arc2D(val x: D, val y: D, val width: D, val height: D, val start: D, val extent: D, val type: Int) : Form() {
    override fun umriss(): Umriss {
        val u = Umriss()
        val cx = x + width / 2; val cy = y + height / 2
        if (type == PIE) { u.bewege(cx, cy); u.bogen(cx, cy, width / 2, height / 2, start, extent, true); u.zu() }
        else { u.bogen(cx, cy, width / 2, height / 2, start, extent, false); if (type == CHORD) u.zu() }
        return u
    }

    class Double(x: D, y: D, width: D, height: D, start: D, extent: D, type: Int) : Arc2D(x, y, width, height, start, extent, type)

    companion object {
        const val OPEN = 0
        const val CHORD = 1
        const val PIE = 2
    }
}

open class QuadCurve2D(val x1: D, val y1: D, val cx: D, val cy: D, val x2: D, val y2: D) : Form() {
    override fun umriss(): Umriss { val u = Umriss(); u.bewege(x1, y1); u.quad(cx, cy, x2, y2); return u }
    override fun contains(x: D, y: D) = false

    class Double(x1: D, y1: D, cx: D, cy: D, x2: D, y2: D) : QuadCurve2D(x1, y1, cx, cy, x2, y2)
}

open class CubicCurve2D(val x1: D, val y1: D, val ax: D, val ay: D, val bx: D, val by: D, val x2: D, val y2: D) : Form() {
    override fun umriss(): Umriss { val u = Umriss(); u.bewege(x1, y1); u.kubik(ax, ay, bx, by, x2, y2); return u }
    override fun contains(x: D, y: D) = false

    class Double(x1: D, y1: D, ax: D, ay: D, bx: D, by: D, x2: D, y2: D) : CubicCurve2D(x1, y1, ax, ay, bx, by, x2, y2)
}

/** Eine Form mit fertigem Umriss (zum Beispiel eine verschobene Form). */
class FertigeForm(private val u: Umriss) : Form() {
    override fun umriss() = u
}

/**
 * Eine zusammengesetzte Fläche: mehrere Teile vereinigt, dazu Löcher, die wieder abgezogen werden.
 * Das Zeichnen übernimmt Graphics2D (Vereinigung über Ausschnitte), hier stehen nur die Teile.
 */
class Area() : Shape {
    val teile = ArrayList<Shape>()
    val loecher = ArrayList<Shape>()

    constructor(s: Shape) : this() {
        if (s is Area) { teile.addAll(s.teile); loecher.addAll(s.loecher) } else teile.add(s)
    }

    fun add(a: Area) { teile.addAll(a.teile); loecher.addAll(a.loecher) }
    fun subtract(a: Area) { loecher.addAll(a.teile) }

    fun createTransformedArea(t: AffineTransform): Area {
        val n = Area()
        for (s in teile) n.teile.add(t.createTransformedShape(s))
        for (s in loecher) n.loecher.add(t.createTransformedShape(s))
        return n
    }

    override fun umriss(): Umriss {
        val u = Umriss()
        for (s in teile) { val v = s.umriss(); u.arten.addAll(v.arten); u.zahlen.addAll(v.zahlen) }
        return u
    }
    override fun contains(x: D, y: D) = teile.any { it.contains(x, y) } && loecher.none { it.contains(x, y) }
    override val bounds2D: Rectangle2D
        get() {
            var l = D.MAX_VALUE; var o = D.MAX_VALUE; var r = -D.MAX_VALUE; var u = -D.MAX_VALUE
            for (s in teile) { val b = s.bounds2D; l = min(l, b.x); o = min(o, b.y); r = max(r, b.x + b.width); u = max(u, b.y + b.height) }
            return if (l > r) Rectangle2D.Double() else Rectangle2D.Double(l, o, r - l, u - o)
        }
}

/** Verschieben, Drehen, Vergrößern: x' = m00·x + m01·y + m02,  y' = m10·x + m11·y + m12. */
class AffineTransform(var m00: D, var m10: D, var m01: D, var m11: D, var m02: D, var m12: D) {
    constructor() : this(1.0, 0.0, 0.0, 1.0, 0.0, 0.0)
    constructor(t: AffineTransform) : this(t.m00, t.m10, t.m01, t.m11, t.m02, t.m12)

    fun concatenate(t: AffineTransform) {
        val a = m00 * t.m00 + m01 * t.m10; val b = m00 * t.m01 + m01 * t.m11; val c = m00 * t.m02 + m01 * t.m12 + m02
        val d = m10 * t.m00 + m11 * t.m10; val e = m10 * t.m01 + m11 * t.m11; val f = m10 * t.m02 + m11 * t.m12 + m12
        m00 = a; m01 = b; m02 = c; m10 = d; m11 = e; m12 = f
    }
    fun translate(x: D, y: D) = concatenate(AffineTransform(1.0, 0.0, 0.0, 1.0, x, y))
    fun scale(sx: D, sy: D) = concatenate(AffineTransform(sx, 0.0, 0.0, sy, 0.0, 0.0))
    fun rotate(w: D) = concatenate(AffineTransform(cos(w), sin(w), -sin(w), cos(w), 0.0, 0.0))

    fun createInverse(): AffineTransform {
        val det = m00 * m11 - m01 * m10
        if (abs(det) < 1e-12) return AffineTransform()
        return AffineTransform(m11 / det, -m10 / det, -m01 / det, m00 / det,
            (m01 * m12 - m11 * m02) / det, (m10 * m02 - m00 * m12) / det)
    }

    fun transform(p: Point2D, ziel: Point2D?): Point2D {
        val x = m00 * p.x + m01 * p.y + m02; val y = m10 * p.x + m11 * p.y + m12
        if (ziel != null) { ziel.x = x; ziel.y = y; return ziel }
        return Point2D.Double(x, y)
    }

    fun createTransformedShape(s: Shape): Shape =
        if (s is Area) s.createTransformedArea(this) else FertigeForm(s.umriss().verschoben(this))

    companion object {
        fun getTranslateInstance(x: D, y: D) = AffineTransform(1.0, 0.0, 0.0, 1.0, x, y)
        fun getScaleInstance(sx: D, sy: D) = AffineTransform(sx, 0.0, 0.0, sy, 0.0, 0.0)
        fun getRotateInstance(w: D, cx: D, cy: D): AffineTransform {
            val t = getTranslateInstance(cx, cy)
            t.rotate(w)
            t.translate(-cx, -cy)
            return t
        }
    }
}
