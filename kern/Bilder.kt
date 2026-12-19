// Farbenfreunde – alle gezeichneten Bilder: Werkzeuge, Tiere, Formen, Sticker, Welten, Kleks.

import java.awt.Color
import java.awt.GradientPaint
import java.awt.Graphics2D
import java.awt.LinearGradientPaint
import java.awt.Paint
import java.awt.Shape
import java.awt.geom.AffineTransform
import java.awt.geom.Arc2D
import java.awt.geom.Area
import java.awt.geom.CubicCurve2D
import java.awt.geom.Ellipse2D
import java.awt.geom.Path2D
import java.awt.geom.RoundRectangle2D
import kotlin.random.Random
import kotlin.math.cos
import kotlin.math.sin

// ---------------------------------------------------------------------------
//  Werkzeuge
// ---------------------------------------------------------------------------

fun Graphics2D.buntstift(koerper: Paint, mine: Color) {
    kasten(-6, -22, 12, 32, 3, koerper, TINTE, 2f)
    form(pfad(-6, 10, 6, 10, 0, 22), c(0xF3D9B1), TINTE, 2f)
    form(pfad(-2.6, 17, 2.6, 17, 0, 22), mine, null)
}

fun Graphics2D.werkzeugBild(nr: Int, cx: Number, cy: Number, massstab: Double = 1.0, muster: Int = 0) {
    when (nr) {
        10 -> lokal(cx, cy, 0.0, massstab) {                       // Musterstift: zeigt das gewählte Muster
            val w = -kotlin.math.PI / 4
            color = c(0xE53935); musterStempel(muster, -12.0, 11.0, 8.5, w, 0)
            color = c(0x1E88E5); musterStempel(muster, 1.0, -1.0, 8.5, w, 1)
            color = c(0x43A047); musterStempel(muster, 13.0, -13.0, 8.5, w, 2)
        }
        11 -> lokal(cx, cy, 0.0, massstab) {                       // Hand
            val hand = Area(RoundRectangle2D.Double(-10.0, -3.0, 21.0, 22.0, 12.0, 12.0))
            for ((x, y) in listOf(-10.0 to -15.0, -4.6 to -20.0, 0.8 to -20.0, 6.2 to -16.0))
                hand.add(Area(RoundRectangle2D.Double(x, y, 4.8, 22.0, 4.8, 4.8)))
            val daumen = AffineTransform.getRotateInstance(bogenmass(-35.0), -10.0, 8.0)
                .createTransformedShape(RoundRectangle2D.Double(-20.0, 5.0, 14.0, 5.6, 5.6, 5.6))
            hand.add(Area(daumen))
            form(hand, c(0xFFD9B3), TINTE, 2f)
        }
        0 -> lokal(cx, cy, 40.0, massstab) { buntstift(c(0xE53935), c(0xE53935)) }
        1 -> lokal(cx, cy, 40.0, massstab) {
            kasten(-4, -24, 8, 26, 3, c(0xB07A45), TINTE, 2f)
            kasten(-5.5, 1, 11, 8, 2, c(0xC9CED6), TINTE, 2f)
            val haare = Path2D.Double()
            haare.moveTo(-5.5, 9.0); haare.lineTo(5.5, 9.0)
            haare.quadTo(6.0, 18.0, 0.0, 25.0); haare.quadTo(-6.0, 18.0, -5.5, 9.0)
            form(haare, c(0x1E88E5), TINTE, 2f)
        }
        2 -> lokal(cx, cy, 40.0, massstab) {
            kasten(-7, -22, 14, 34, 3, c(0xFDD835), TINTE, 2f)
            kasten(-7, -10, 14, 14, 0, c(0xF9A825), TINTE, 2f)
            form(pfad(-5, 12, 5, 12, 2, 23, -2, 23), c(0xFDD835), TINTE, 2f)
        }
        3 -> lokal(cx, cy, 40.0, massstab) {
            kasten(-6.5, -23, 13, 30, 5, c(0x43A047), TINTE, 2f)
            kasten(-4, 7, 8, 9, 2, c(0x2E7D32), TINTE, 2f)
            kasten(-2, 16, 4, 7, 2, c(0x1B5E20), TINTE, 1.5f)
        }
        4 -> lokal(cx, cy, 0.0, massstab) {
            kasten(-4, -6, 22, 28, 5, c(0x00ACC1), TINTE, 2f)
            kasten(2, -13, 10, 7, 2, c(0xC9CED6), TINTE, 2f)
            for ((x, y, r) in listOf(Triple(-10, -14, 2.4), Triple(-17, -9, 2.0), Triple(-13, -21, 1.8),
                Triple(-21, -18, 2.2), Triple(-6, -20, 1.6), Triple(-22, -3, 1.6)))
                kreis(x, y, r, c(0x00ACC1))
        }
        5 -> lokal(cx, cy, 40.0, massstab) {
            val verlauf = LinearGradientPaint(0f, -22f, 0f, 10f,
                floatArrayOf(0f, 0.2f, 0.4f, 0.6f, 0.8f, 1f), REGENBOGEN.toTypedArray())
            buntstift(verlauf, c(0x8E24AA))
        }
        6 -> {
            lokal(cx, cy, 40.0, massstab) { buntstift(c(0xF06292), c(0xF06292)) }
            lokal(cx, cy, 0.0, massstab) {
                form(stern(15.0, -15.0, 8.0, 3.4, 4), c(0xFFC107), TINTE, 1.5f)
                form(stern(20.0, 6.0, 5.0, 2.2, 4), c(0xFFC107), TINTE, 1.2f)
                form(stern(-2.0, -22.0, 4.5, 2.0, 4), c(0xFFC107), TINTE, 1.2f)
            }
        }
        7 -> lokal(cx, cy, 0.0, massstab) {
            color = TINTE; stroke = strich(2f)
            draw(Arc2D.Double(-13.0, -24.0, 22.0, 26.0, 0.0, 180.0, Arc2D.OPEN))
            form(pfad(-15, -10, 11, -10, 7, 18, -11, 18), c(0xD5DCE6), TINTE, 2f)
            oval(-2, -10, 13, 4.5, c(0x8E44AD), TINTE, 2f)
            val tropfen = Path2D.Double()
            tropfen.moveTo(19.0, -2.0); tropfen.quadTo(26.0, 9.0, 19.0, 12.0); tropfen.quadTo(12.0, 9.0, 19.0, -2.0)
            form(tropfen, c(0x8E44AD), TINTE, 1.8f)
        }
        8 -> lokal(cx, cy, 40.0, massstab) {
            kasten(-9, -19, 18, 38, 5, c(0x64B5F6), TINTE, 2f)
            val alterAusschnitt = clip
            clip(RoundRectangle2D.Double(-9.0, -19.0, 18.0, 38.0, 10.0, 10.0))
            paint = c(0xF48FB1); fill(RoundRectangle2D.Double(-9.0, 2.0, 18.0, 20.0, 0.0, 0.0))
            clip = alterAusschnitt
            kasten(-9, -19, 18, 38, 5, null, TINTE, 2f)
            linie(-9, 2, 9, 2, TINTE, 2f)
        }
        9 -> {
            lokal(cx, cy, 40.0, massstab) {
                kasten(-2.5, -10, 5, 34, 2, c(0x5D4A9C), TINTE, 2f)
                kasten(-2.5, 14, 5, 10, 2, WEISS, TINTE, 2f)
            }
            lokal(cx, cy, 0.0, massstab) {
                form(stern(10.0, -13.0, 12.0, 5.2, 5), c(0xFFC107), TINTE, 2f)
                form(stern(-12.0, -18.0, 4.5, 2.0, 4), c(0xFFC107), TINTE, 1.2f)
                form(stern(22.0, 6.0, 4.0, 1.8, 4), c(0xFFC107), TINTE, 1.2f)
            }
        }
    }
}

// ---------------------------------------------------------------------------
//  Tiere als Ausmalbilder
//  T_FLAECHE malt nur die weißen Flächen (kommt auf die Farbebene),
//  T_LINIEN nur Umrisse und Details (kommt auf die geschützte Linienebene).
// ---------------------------------------------------------------------------

const val T_ALLES = 0
const val T_FLAECHE = 1
const val T_LINIEN = 2

/** Ein dicker, gebogener Schwanz als ausmalbare Fläche. */
private fun schwanz(x1: Double, y1: Double, ax: Double, ay: Double, bx: Double, by: Double,
                    x2: Double, y2: Double, dicke: Float): Shape =
    strich(dicke).createStrokedShape(CubicCurve2D.Double(x1, y1, ax, ay, bx, by, x2, y2))

fun Graphics2D.tier(nr: Int, cx: Number, cy: Number, massstab: Double = 1.0, modus: Int = T_ALLES,
                    augenZu: Boolean = false) {
    val w: Paint? = if (modus == T_LINIEN) null else WEISS
    val t: Color? = if (modus == T_FLAECHE) null else TINTE
    val det = modus != T_FLAECHE
    val d = 2.2f
    val rosa = c(0xF48FB1)
    // Augen: offen ein Punkt, beim Blinzeln ein Strich
    val auge: (Double, Double, Double) -> Unit = { x, y, r ->
        if (augenZu) linie(x - r, y, x + r, y, TINTE, 1.6f) else kreis(x, y, r, TINTE)
    }
    lokal(cx, cy, 0.0, massstab) {
        when (nr) {
            0 -> {                                                 // Katze, sitzend
                form(schwanz(10.0, 27.0, 30.0, 31.0, 36.0, 14.0, 27.0, 3.0, 8f), w, t, d)
                oval(0, 14, 15, 18, w, t, d)
                oval(-6, 30, 6, 4.2, w, t, d); oval(6, 30, 6, 4.2, w, t, d)
                form(pfad(-17, -17, -15, -35, -4, -25), w, t, d)
                form(pfad(17, -17, 15, -35, 4, -25), w, t, d)
                oval(0, -12, 19, 16, w, t, d)
                if (det) {
                    auge(-7.0, -14.0, 2.4); auge(7.0, -14.0, 2.4)
                    form(pfad(-2.5, -9, 2.5, -9, 0, -6), rosa, TINTE, 1.2f)
                    color = TINTE; stroke = strich(1.4f)
                    draw(Arc2D.Double(-5.0, -8.0, 5.0, 4.5, 180.0, 180.0, Arc2D.OPEN))
                    draw(Arc2D.Double(0.0, -8.0, 5.0, 4.5, 180.0, 180.0, Arc2D.OPEN))
                    linie(-9, -8, -25, -10, TINTE, 1.3f); linie(-9, -6, -25, -3, TINTE, 1.3f)
                    linie(9, -8, 25, -10, TINTE, 1.3f); linie(9, -6, 25, -3, TINTE, 1.3f)
                    linie(0, 21, 0, 29, TINTE, 1.4f)
                }
            }
            1 -> {                                                 // Hund, sitzend, mit Halsband
                form(schwanz(11.0, 25.0, 24.0, 25.0, 32.0, 17.0, 30.0, 6.0, 6.5f), w, t, d)
                oval(0, 15, 15, 17, w, t, d)
                oval(-7, 30, 6.5, 4.2, w, t, d); oval(7, 30, 6.5, 4.2, w, t, d)
                kasten(-10, 0, 20, 7, 3, w, t, d)
                oval(0, -14, 17, 15, w, t, d)
                oval(-18, -11, 6.5, 13, w, t, d); oval(18, -11, 6.5, 13, w, t, d)
                oval(0, -8, 9, 7, w, t, 1.8f)
                if (det) {
                    auge(-7.0, -18.0, 2.4); auge(7.0, -18.0, 2.4)
                    oval(0, -11.5, 3.6, 2.6, TINTE)
                    linie(0, -9, 0, -5.5, TINTE, 1.4f)
                    kreis(0, 8, 2.4, c(0xFFD23F), TINTE, 1.2f)
                    linie(0, 22, 0, 29, TINTE, 1.4f)
                }
            }
            2 -> {                                                 // Fisch
                form(pfad(-8, -12, 4, -25, 12, -11), w, t, d)
                form(pfad(-4, 12, 4, 22, 9, 11), w, t, d)
                form(pfad(13, 0, 32, -16, 32, 16), w, t, d)
                oval(-5, 0, 24, 15, w, t, d)
                if (det) {
                    auge(-17.0, -4.0, 2.6)
                    color = TINTE; stroke = strich(1.6f)
                    draw(Arc2D.Double(-12.0, -9.0, 10.0, 18.0, -70.0, 140.0, Arc2D.OPEN))
                    draw(Arc2D.Double(-2.0, -8.0, 10.0, 16.0, -70.0, 140.0, Arc2D.OPEN))
                    draw(Arc2D.Double(-27.0, 2.0, 7.0, 6.0, 200.0, 130.0, Arc2D.OPEN))
                }
            }
            3 -> {                                                 // Schmetterling
                oval(-15, -9, 14, 12, w, t, d); oval(15, -9, 14, 12, w, t, d)
                oval(-12, 12, 10, 10, w, t, d); oval(12, 12, 10, 10, w, t, d)
                if (det) {
                    kreis(-16, -9, 4, null, TINTE, 1.4f); kreis(16, -9, 4, null, TINTE, 1.4f)
                    oval(0, 2, 3.4, 19, TINTE)
                    linie(0, -16, -8, -29, TINTE, 1.8f); linie(0, -16, 8, -29, TINTE, 1.8f)
                }
            }
            4 -> {                                                 // Vogel
                form(pfad(-18, 2, -34, -8, -31, 8), w, t, d)
                if (det) { linie(-4, 20, -4, 29, TINTE, 2f); linie(6, 20, 6, 29, TINTE, 2f) }
                oval(0, 5, 22, 16, w, t, d)
                kreis(16, -11, 11, w, t, d)
                if (det) {
                    form(pfad(26, -15, 37, -10, 26, -6), c(0xFDD835), TINTE, 1.8f)
                    auge(19.0, -13.0, 2.2)
                    val fluegel = Path2D.Double()
                    fluegel.moveTo(-12.0, 2.0); fluegel.quadTo(-2.0, 19.0, 9.0, 3.0)
                    form(fluegel, null, TINTE, 1.8f)
                }
            }
            5 -> {                                                 // Hase, sitzend
                kreis(15, 23, 5.5, w, t, d)
                oval(-7, -26, 5.5, 12, w, t, d); oval(7, -26, 5.5, 12, w, t, d)
                oval(0, 16, 15, 16, w, t, d)
                oval(-9, 30, 8.5, 4.5, w, t, d); oval(9, 30, 8.5, 4.5, w, t, d)
                oval(0, -6, 15, 13, w, t, d)
                if (det) {
                    oval(-7, -26, 2, 7, null, TINTE, 1.2f); oval(7, -26, 2, 7, null, TINTE, 1.2f)
                    auge(-6.0, -9.0, 2.4); auge(6.0, -9.0, 2.4)
                    form(pfad(-2.5, -4, 2.5, -4, 0, -1), rosa, TINTE, 1.2f)
                    linie(0, -1, 0, 1.5, TINTE, 1.3f)
                    kasten(-2.2, 1.5, 4.4, 3.6, 0.8, WEISS, TINTE, 1.2f)
                    linie(-8, -2, -22, -4, TINTE, 1.2f); linie(-8, 0, -22, 3, TINTE, 1.2f)
                    linie(8, -2, 22, -4, TINTE, 1.2f); linie(8, 0, 22, 3, TINTE, 1.2f)
                }
            }
            6 -> {                                                 // Schildkröte
                form(pfad(-26, 5, -35, 10, -26, 12), w, t, d)
                oval(-17, 14, 7, 6, w, t, d); oval(11, 14, 7, 6, w, t, d)
                kreis(26, 3, 8.5, w, t, d)
                form(Arc2D.Double(-28.0, -22.0, 50.0, 64.0, 0.0, 180.0, Arc2D.CHORD), w, t, d)
                if (det) {
                    auge(29.0, 1.0, 2.0)
                    linie(-12, -14, -8, 10, TINTE, 1.6f); linie(6, -14, 3, 10, TINTE, 1.6f)
                    linie(-22, -2, 16, -2, TINTE, 1.6f)
                }
            }
            7 -> {                                                 // Marienkäfer
                if (det) {
                    for (s in intArrayOf(-1, 1)) {
                        linie(s * 19, -5, s * 30, -10, TINTE, 1.8f); linie(s * 22, 6, s * 33, 6, TINTE, 1.8f)
                        linie(s * 18, 16, s * 28, 22, TINTE, 1.8f)
                    }
                    linie(-4, -24, -10, -32, TINTE, 1.8f); linie(4, -24, 10, -32, TINTE, 1.8f)
                    kreis(0, -19, 9, TINTE)
                }
                kreis(0, 5, 22, w, t, d)
                if (det) {
                    linie(0, -17, 0, 27, TINTE, 1.8f)
                    for ((x, y) in listOf(-10 to -5, 10 to -5, -11 to 11, 11 to 11)) kreis(x, y, 3.6, TINTE)
                }
            }
        }
    }
}

// ---------------------------------------------------------------------------
//  Figuren: Formen, Tiere und Sticker, die auf dem Blatt liegen und sich
//  anfassen lassen. Gezeichnet wird in "Figurmaßen" um den Nullpunkt (-36..36).
//  figurUnten malt die Flächen, darüber kommt die Bemalung des Kindes,
//  figurOben malt die Umrisse obendrauf.
// ---------------------------------------------------------------------------

const val F_FORM = 1
const val F_TIER = 2
const val F_STICKER = 3

fun Graphics2D.figurUnten(art: Int, nr: Int, farbe: Color) {
    when (art) {
        F_FORM -> form(AffineTransform.getScaleInstance(32.0, 32.0).createTransformedShape(formUmriss(nr)), farbe, null)
        F_TIER -> tier(nr, 0, 0, 1.0, T_FLAECHE)
        F_STICKER -> sticker(nr, 0, 0, 1.0)
    }
}

fun Graphics2D.figurOben(art: Int, nr: Int, augenZu: Boolean) {
    when (art) {
        F_FORM -> form(AffineTransform.getScaleInstance(32.0, 32.0).createTransformedShape(formUmriss(nr)), null, TINTE, 2f)
        F_TIER -> tier(nr, 0, 0, 1.0, T_LINIEN, augenZu)
    }
}

// ---------------------------------------------------------------------------
//  Stempel des Musterstifts: gefüllt in der gerade gesetzten Farbe.
//  s ist die halbe Größe, winkel die Malrichtung, schritt zählt die Stempel.
// ---------------------------------------------------------------------------

fun Graphics2D.musterStempel(nr: Int, x: Double, y: Double, s: Double, winkel: Double, schritt: Int) {
    val farbe = color
    val grad = gradmass(winkel) + 90
    when (nr) {
        0 -> fill(herz(x, y, s * 0.85))
        1 -> fill(stern(x, y, s, s * 0.45))
        2 -> lokal(x, y, grad, s / 10) {                           // Pfote
            oval(0, 3.5, 5.6, 4.8, farbe)
            kreis(-6.6, -2.4, 2.4, farbe); kreis(-2.5, -6.6, 2.6, farbe)
            kreis(2.5, -6.6, 2.6, farbe); kreis(6.6, -2.4, 2.4, farbe)
        }
        3 -> lokal(x, y, grad, s / 10) {                           // Fußspur, abwechselnd links und rechts
            val seite = if (schritt % 2 == 0) -1.0 else 1.0
            translate(seite * 5.5, 0.0); scale(seite, 1.0)
            oval(0, -0.5, 4.8, 4.6, farbe)                         // Ballen
            oval(-0.7, 5.4, 3.3, 4.6, farbe)                       // Ferse
            kreis(3.7, -6.8, 2.0, farbe); kreis(1.0, -8.3, 1.6, farbe); kreis(-1.3, -8.3, 1.4, farbe)
            kreis(-3.3, -7.5, 1.25, farbe); kreis(-4.8, -6.0, 1.1, farbe)
        }
        4 -> {                                                     // Blume
            for (i in 0 until 5) {
                val a = 2 * kotlin.math.PI * i / 5 - kotlin.math.PI / 2
                kreis(x + s * 0.55 * cos(a), y + s * 0.55 * sin(a), s * 0.42, farbe)
            }
            kreis(x, y, s * 0.3, c(0xFFF3B0))
        }
        else -> kreis(x, y, s * 0.6, farbe)                        // Punkt
    }
    color = farbe
}

// ---------------------------------------------------------------------------
//  Formen (Umriss im Einheitsmaß von -1 bis 1) und fertige bunte Sticker
// ---------------------------------------------------------------------------

fun formUmriss(nr: Int): Shape = when (nr) {
    0 -> Ellipse2D.Double(-1.0, -1.0, 2.0, 2.0)
    1 -> RoundRectangle2D.Double(-0.9, -0.9, 1.8, 1.8, 0.3, 0.3)
    2 -> pfad(0, -0.95, 1, 0.85, -1, 0.85)
    3 -> stern(0.0, 0.05, 1.05, 0.46)
    4 -> herz(0.0, 0.05, 0.9)
    5 -> pfad(0, -1, 0.78, 0, 0, 1, -0.78, 0)
    6 -> Area(Ellipse2D.Double(-1.0, -1.0, 2.0, 2.0)).apply {
        subtract(Area(Ellipse2D.Double(-0.3, -1.1, 1.9, 1.9)))
    }
    else -> wolkenForm(1.0)
}

fun Graphics2D.sticker(nr: Int, cx: Number, cy: Number, massstab: Double = 1.0) = lokal(cx, cy, 0.0, massstab) {
    val d = 2.4f
    when (nr) {
        0 -> {                                                     // Sonne
            for (i in 0 until 10) {
                val a = 2 * kotlin.math.PI * i / 10
                linie(23 * cos(a), 23 * sin(a), 30 * cos(a), 30 * sin(a), c(0xFFB300), 4f)
            }
            kreis(0, 0, 19, c(0xFFD84D), TINTE, d)
            kreis(-7, -3, 2.4, TINTE); kreis(7, -3, 2.4, TINTE)
            form(Arc2D.Double(-8.0, -5.0, 16.0, 15.0, 200.0, 140.0, Arc2D.OPEN), null, TINTE, 2f)
        }
        1 -> form(wolkenForm(30.0), WEISS, TINTE, d)               // Wolke
        2 -> {                                                     // Blume
            linie(0, 4, 0, 30, c(0x2E7D32), 4.5f)
            oval(-8, 21, 8, 4, c(0x43A047), TINTE, 1.6f); oval(8, 16, 8, 4, c(0x43A047), TINTE, 1.6f)
            for (i in 0 until 5) {
                val a = 2 * kotlin.math.PI * i / 5 - kotlin.math.PI / 2
                kreis(13 * cos(a), -9 + 13 * sin(a), 9, c(0xF06292), TINTE, 1.8f)
            }
            kreis(0, -9, 7, c(0xFFD23F), TINTE, 1.8f)
        }
        3 -> {                                                     // Baum
            kasten(-5, 6, 10, 25, 2, c(0x8D6E63), TINTE, d)
            val krone = Area(Ellipse2D.Double(-24.0, -14.0, 28.0, 28.0))
            krone.add(Area(Ellipse2D.Double(-4.0, -14.0, 28.0, 28.0)))
            krone.add(Area(Ellipse2D.Double(-15.0, -31.0, 30.0, 30.0)))
            form(krone, c(0x43A047), TINTE, d)
        }
        4 -> {                                                     // Haus
            kasten(-20, -4, 40, 33, 2, c(0xFFE0B2), TINTE, d)
            form(pfad(-27, -4, 0, -29, 27, -4), c(0xE53935), TINTE, d)
            kasten(-5, 11, 11, 18, 1, c(0x8D6E63), TINTE, 2f)
            kasten(9, 3, 8, 8, 1, c(0x81D4FA), TINTE, 2f)
            kasten(-17, 3, 8, 8, 1, c(0x81D4FA), TINTE, 2f)
        }
        5 -> form(herz(0.0, 2.0, 26.0), c(0xE53935), TINTE, d)     // Herz
        6 -> {                                                     // Stern
            form(stern(0.0, 1.0, 30.0, 13.5), c(0xFFC107), TINTE, d)
            kreis(-5, 0, 2.2, TINTE); kreis(5, 0, 2.2, TINTE)
            form(Arc2D.Double(-5.0, 0.0, 10.0, 9.0, 200.0, 140.0, Arc2D.OPEN), null, TINTE, 1.8f)
        }
        7 -> {                                                     // Regenbogen
            for ((i, f) in REGENBOGEN.withIndex()) {
                val r = 27.0 - i * 3.6
                color = f; stroke = strich(3.9f)
                draw(Arc2D.Double(-r, 12 - r, r * 2, r * 2, 0.0, 180.0, Arc2D.OPEN))
            }
            form(wolkenForm(11.0).createTransformedArea(AffineTransform.getTranslateInstance(-19.0, 14.0)), WEISS, TINTE, 1.6f)
            form(wolkenForm(11.0).createTransformedArea(AffineTransform.getTranslateInstance(19.0, 14.0)), WEISS, TINTE, 1.6f)
        }
        // ---- ab hier die Belohnungs-Sticker, die beim Spielen gewonnen werden ----
        8 -> {                                                     // Krone
            form(pfad(-24, 14, -27, -12, -12, 2, 0, -19, 12, 2, 27, -12, 24, 14), c(0xFFC107), TINTE, d)
            kasten(-24, 14, 48, 9, 2, c(0xFFA000), TINTE, d)
            kreis(-27, -13, 3.6, c(0xE53935), TINTE, 1.4f); kreis(0, -20, 3.6, c(0x1E88E5), TINTE, 1.4f)
            kreis(27, -13, 3.6, c(0x43A047), TINTE, 1.4f)
            kreis(-12, 18.5, 2.2, c(0xE53935)); kreis(0, 18.5, 2.2, c(0x1E88E5)); kreis(12, 18.5, 2.2, c(0x43A047))
        }
        9 -> {                                                     // Rakete
            form(pfad(-6, 13, 0, 31, 6, 13), c(0xFF9800), TINTE, 1.8f)
            form(pfad(-9, 0, -21, 18, -9, 13), c(0xE53935), TINTE, d)
            form(pfad(9, 0, 21, 18, 9, 13), c(0xE53935), TINTE, d)
            val rumpf = Path2D.Double()
            rumpf.moveTo(0.0, -31.0); rumpf.quadTo(15.0, -12.0, 10.0, 13.0); rumpf.lineTo(-10.0, 13.0)
            rumpf.quadTo(-15.0, -12.0, 0.0, -31.0)
            form(rumpf, c(0xECEFF1), TINTE, d)
            kreis(0, -9, 5.5, c(0x4FC3F7), TINTE, 1.8f)
        }
        10 -> {                                                    // Luftballon
            val schnur = Path2D.Double()
            schnur.moveTo(0.0, 16.0); schnur.quadTo(8.0, 23.0, 0.0, 31.0)
            form(schnur, null, TINTE, 1.6f)
            oval(0, -9, 17, 21, c(0xE53935), TINTE, d)
            form(pfad(-3.5, 12, 3.5, 12, 0, 17), c(0xE53935), TINTE, 1.6f)
            oval(-6, -17, 3, 5.5, c(0xFFFFFF, 170))
        }
        11 -> {                                                    // Eis
            form(pfad(-12, 2, 12, 2, 0, 31), c(0xE0A458), TINTE, d)
            kreis(-7.5, -5, 10.5, c(0xF48FB1), TINTE, d); kreis(7.5, -5, 10.5, c(0xFFF3B0), TINTE, d)
            kreis(0, -17, 10.5, c(0x8D6E63), TINTE, d)
        }
        12 -> {                                                    // Auto
            form(pfad(-17, -2, -11, -16, 11, -16, 19, -2), c(0x81D4FA), TINTE, d)
            kasten(-29, -2, 58, 17, 6, c(0xE53935), TINTE, d)
            kreis(-15, 16, 7.5, TINTE); kreis(15, 16, 7.5, TINTE)
            kreis(-15, 16, 3, c(0xCFD8DC)); kreis(15, 16, 3, c(0xCFD8DC))
            kreis(25, 3, 2.4, c(0xFFF59D), TINTE, 1.2f)
        }
        13 -> {                                                    // Pokal
            color = TINTE; stroke = strich(d)
            draw(Arc2D.Double(-25.0, -22.0, 16.0, 18.0, 90.0, 180.0, Arc2D.OPEN))
            draw(Arc2D.Double(9.0, -22.0, 16.0, 18.0, 270.0, 180.0, Arc2D.OPEN))
            val kelch = Path2D.Double()
            kelch.moveTo(-15.0, -26.0); kelch.lineTo(15.0, -26.0); kelch.quadTo(15.0, 0.0, 4.0, 4.0)
            kelch.lineTo(-4.0, 4.0); kelch.quadTo(-15.0, 0.0, -15.0, -26.0)
            form(kelch, c(0xFFC107), TINTE, d)
            kasten(-3.5, 4, 7, 11, 1, c(0xFFA000), TINTE, d)
            kasten(-13, 15, 26, 8, 2, c(0xFFA000), TINTE, d)
            form(stern(0.0, -13.0, 7.0, 3.0), WEISS, null)
        }
        14 -> {                                                    // Diamant
            form(pfad(-23, -8, -12, -22, 12, -22, 23, -8, 0, 27), c(0x4FC3F7), TINTE, d)
            form(pfad(-12, -22, -6, -8, 0, -22, 6, -8, 12, -22, zu = false), null, TINTE, 1.4f)
            linie(-23, -8, 23, -8, TINTE, 1.4f)
            linie(-6, -8, 0, 27, TINTE, 1.4f); linie(6, -8, 0, 27, TINTE, 1.4f)
        }
        15 -> {                                                    // Geschenk
            kasten(-22, -6, 44, 31, 3, c(0xB388FF), TINTE, d)
            kasten(-4.5, -6, 9, 31, 0, c(0xFFD23F), TINTE, 1.6f)
            kasten(-25, -15, 50, 10, 3, c(0x9575CD), TINTE, d)
            kasten(-4.5, -15, 9, 10, 0, c(0xFFD23F), TINTE, 1.6f)
            oval(-8, -21, 8, 5, c(0xFFD23F), TINTE, 1.8f); oval(8, -21, 8, 5, c(0xFFD23F), TINTE, 1.8f)
        }
    }
}

// ---------------------------------------------------------------------------
//  Welten: Hintergründe in der Größe 1116 x 700, bewusst mit einfarbigen
//  Flächen gemalt, damit der Fülleimer sie sauber umfärben kann.
// ---------------------------------------------------------------------------

private fun Graphics2D.weltSonne(x: Double, y: Double, farbe: Color, strahl: Color) {
    for (i in 0 until 12) {
        val a = 2 * kotlin.math.PI * i / 12
        linie(x + 70 * cos(a), y + 70 * sin(a), x + 92 * cos(a), y + 92 * sin(a), strahl, 7f)
    }
    kreis(x, y, 56, farbe)
}

private fun Graphics2D.weltWolke(x: Double, y: Double) {
    form(wolkenForm(74.0).createTransformedArea(AffineTransform.getTranslateInstance(x, y)), WEISS, null)
}

private fun Graphics2D.sterne(keim: Long, anzahl: Int, bisY: Int) {
    val z = Random(keim)
    for (i in 0 until anzahl)
        kreis(z.nextInt(1116), z.nextInt(bisY), 1.6 + z.nextDouble() * 2.4, if (i % 3 == 0) c(0xFFE082) else WEISS)
}

private fun Graphics2D.tanne(x: Double, y: Double, s: Double) {
    kasten(x - 7 * s, y + 60 * s, 14 * s, 30 * s, 2, c(0x795548))
    for (i in 0 until 3) {
        val b = (26 + i * 12) * s
        val oben = y - 40 * s + i * 30 * s
        form(pfad(x, oben, x + b, oben + 44 * s, x - b, oben + 44 * s), c(0x2E7D32), null)
    }
}

private fun Graphics2D.kaktus(x: Double, y: Double, s: Double) {
    val gruen = c(0x4CAF50)
    kasten(x - 16 * s, y - 80 * s, 32 * s, 150 * s, 16 * s, gruen)
    kasten(x - 52 * s, y - 30 * s, 22 * s, 60 * s, 11 * s, gruen)
    kasten(x - 52 * s, y + 10 * s, 50 * s, 22 * s, 11 * s, gruen)
    kasten(x + 30 * s, y - 50 * s, 22 * s, 62 * s, 11 * s, gruen)
    kasten(x + 2 * s, y - 10 * s, 50 * s, 22 * s, 11 * s, gruen)
}

fun Graphics2D.welt(nr: Int) {
    val b = 1116; val h = 700
    fun flaeche(f: Color) { color = f; fillRect(0, 0, b, h) }
    when (nr) {
        0 -> flaeche(WEISS)
        1 -> {                                                     // Wiese
            flaeche(c(0xCFEBFF))
            weltSonne(1004.0, 96.0, c(0xFFD84D), c(0xFFC93C))
            weltWolke(210.0, 110.0); weltWolke(640.0, 80.0)
            oval(268, 750, 640, 300, c(0xA5DC86))
            oval(848, 800, 600, 320, c(0x7CC45C))
        }
        2 -> {                                                     // Meer
            flaeche(c(0xCFEBFF))
            weltSonne(150.0, 110.0, c(0xFFD84D), c(0xFFC93C))
            weltWolke(720.0, 96.0)
            form(pfad(836, 196, 836, 318, 912, 318), WEISS, TINTE, 3f)
            linie(828, 190, 828, 336, c(0x6D4C41), 6f)
            form(pfad(752, 330, 912, 330, 880, 380, 784, 380), c(0x8D6E63), null)
            color = c(0x4FB3E8); fillRect(0, 362, b, h - 362)
            var x = 0
            while (x <= b) { kreis(x, 366, 26, c(0x4FB3E8)); x += 46 }
            oval(330, 760, 720, 170, c(0xF6DFA4))
        }
        3 -> {                                                     // Weltraum
            flaeche(c(0x1B1B4B))
            sterne(3, 90, 700)
            kreis(250, 210, 72, c(0xFF8A65))
            oval(250, 210, 122, 22, null, c(0xFFD180), 9f)
            kreis(900, 150, 62, c(0xECEFF1))
            kreis(880, 134, 13, c(0xCFD8DC)); kreis(922, 172, 9, c(0xCFD8DC)); kreis(898, 186, 6, c(0xCFD8DC))
            kreis(800, 470, 36, c(0x80DEEA))
            oval(558, 830, 760, 200, c(0x7986CB))
        }
        4 -> {                                                     // Winter
            flaeche(c(0xD3E9F7))
            val z = Random(5)
            for (i in 0 until 70) kreis(z.nextInt(b), z.nextInt(430), 3.0 + z.nextDouble() * 2.5, WEISS)
            tanne(170.0, 380.0, 1.3); tanne(960.0, 400.0, 1.1); tanne(1050.0, 440.0, 0.8)
            oval(250, 770, 640, 290, c(0xF2F8FD))
            oval(880, 810, 600, 310, WEISS)
        }
        5 -> {                                                     // Wüste
            flaeche(c(0xFFE7BA))
            weltSonne(900.0, 120.0, c(0xFFB74D), c(0xFFA726))
            oval(250, 790, 660, 300, c(0xF2C078))
            kaktus(250.0, 470.0, 1.0)
            oval(880, 840, 620, 320, c(0xE5A85C))
            kaktus(870.0, 500.0, 0.75)
        }
        6 -> {                                                     // Nacht
            flaeche(c(0x26315F))
            sterne(11, 70, 460)
            kreis(930, 130, 58, c(0xFFE082))
            kreis(956, 112, 50, c(0x26315F))
            oval(268, 770, 640, 300, c(0x2F6B55))
            oval(848, 820, 600, 320, c(0x3F8A68))
        }
        7 -> {                                                     // Unterwasser
            flaeche(c(0x7FD3F2))
            color = c(0xB5E8F8); fillRect(0, 0, b, 70)
            var x = 0
            while (x <= b) { kreis(x, 70, 30, c(0xB5E8F8)); x += 52 }
            for ((sx, sh) in listOf(120 to 260, 190 to 180, 940 to 300, 1010 to 200)) {
                val p = Path2D.Double()
                p.moveTo(sx.toDouble(), 690.0)
                var y = 690.0; var links = true
                while (y > 690.0 - sh) {
                    p.quadTo(sx + (if (links) -34.0 else 34.0), y - 30, sx.toDouble(), y - 60)
                    y -= 60; links = !links
                }
                color = c(0x2E9E6B); stroke = strich(18f); draw(p)
            }
            oval(558, 770, 820, 160, c(0xF6DFA4))
            for ((bx, by, br) in listOf(Triple(300, 420, 16), Triple(326, 350, 10), Triple(310, 290, 7),
                Triple(760, 300, 14), Triple(782, 230, 9), Triple(520, 180, 11)))
                kreis(bx, by, br, null, WEISS, 3.5f)
        }
    }
}

// ---------------------------------------------------------------------------
//  Kleks und das Logo
// ---------------------------------------------------------------------------

fun Graphics2D.kleks(cx: Number, cy: Number, mundAuf: Boolean, massstab: Double = 1.0) = lokal(cx, cy, 0.0, massstab) {
    val klecks = Area(Ellipse2D.Double(-38.0, -36.0, 76.0, 72.0))
    for ((bx, by, br) in listOf(Triple(-30.0, -24.0, 16.0), Triple(27.0, -27.0, 15.0), Triple(36.0, 8.0, 13.0),
        Triple(-35.0, 14.0, 14.0), Triple(2.0, 33.0, 15.0), Triple(-4.0, -37.0, 12.0), Triple(26.0, 30.0, 10.0)))
        klecks.add(Area(Ellipse2D.Double(bx - br, by - br, br * 2, br * 2)))
    form(klecks, GradientPaint(-40f, -40f, c(0x2ED1C4), 40f, 44f, c(0x6C4DF2)), TINTE, 3f)
    oval(-13, -8, 9.5, 11.5, WEISS, TINTE, 2f); oval(13, -8, 9.5, 11.5, WEISS, TINTE, 2f)
    kreis(-15, -6, 4.6, TINTE); kreis(11, -6, 4.6, TINTE)
    oval(-24, 9, 6, 3.6, c(0xFF8FB1, 200)); oval(24, 9, 6, 3.6, c(0xFF8FB1, 200))
    if (mundAuf) oval(0, 13, 9, 8, c(0x3B1F5E), TINTE, 2f)
    else form(Arc2D.Double(-11.0, 2.0, 22.0, 20.0, 190.0, 160.0, Arc2D.CHORD), c(0x3B1F5E), TINTE, 2f)
}

fun Graphics2D.logo(x: Double, y: Double, s: Double = 1.0) = lokal(x, y, 0.0, s) {
    kreis(0, -9, 15, c(0xFF5A5F)); kreis(18, 1, 15, c(0xFFD23F)); kreis(-2, 9, 13, c(0x3DDC97))
    kreis(0, -9, 15, null, WEISS, 2f); kreis(18, 1, 15, null, WEISS, 2f); kreis(-2, 9, 13, null, WEISS, 2f)
}

/** Zeichen für den Spiegel-Schalter: 0 aus, 1 Spiegel, 2 Kaleidoskop. */
fun Graphics2D.spiegelBild(modus: Int, cx: Double, cy: Double, farbe: Color) = lokal(cx, cy) {
    if (modus == 2) {
        for (i in 0 until 6) {
            val a = kotlin.math.PI * i / 3
            form(pfad(0, 0, 12 * cos(a - 0.3), 12 * sin(a - 0.3), 12 * cos(a + 0.3), 12 * sin(a + 0.3)), REGENBOGEN[i], farbe, 1.2f)
        }
    } else {
        form(pfad(-4, -9, -4, 9, -13, 0), if (modus == 1) c(0xFF5A5F) else null, farbe, 2f)
        form(pfad(4, -9, 4, 9, 13, 0), if (modus == 1) c(0x4FC3F7) else null, farbe, 2f)
        for (y in intArrayOf(-10, -3, 4)) linie(0, y, 0, y + 4, farbe, 2f)
    }
}

fun Graphics2D.leistenBild(nr: Int, cx: Double, cy: Double, farbe: Color) = lokal(cx, cy) {
    color = farbe; stroke = strich(2.4f)
    when (nr) {
        0 -> {
            kasten(-8, -11, 16, 22, 3, null, farbe, 2.4f)
            linie(-4, 0, 4, 0, farbe, 2.4f); linie(0, -4, 0, 4, farbe, 2.4f)
        }
        1 -> {
            kasten(-11, -9, 22, 18, 3, null, farbe, 2.4f)
            form(pfad(-8, 6, -2, -2, 2, 3, 5, 0, 8, 6, zu = false), null, farbe, 2f)
            kreis(5, -4, 1.8, farbe)
        }
        2 -> {
            linie(0, -11, 0, 3, farbe, 2.6f)
            form(pfad(-6, -3, 0, 4, 6, -3, zu = false), null, farbe, 2.6f)
            form(pfad(-10, 3, -10, 10, 10, 10, 10, 3, zu = false), null, farbe, 2.6f)
        }
        3, 4 -> {
            val s = if (nr == 3) 1.0 else -1.0
            draw(Arc2D.Double(-9.0, -7.0, 18.0, 16.0, if (nr == 3) -60.0 else 240.0, if (nr == 3) 220.0 else -220.0, Arc2D.OPEN))
            form(pfad(-13 * s, -8, -9 * s, 1, -3 * s, -5), farbe, farbe, 1.5f)
        }
        5 -> {
            kasten(-6, -11, 12, 7, 1, null, farbe, 2.2f)
            kasten(-11, -4, 22, 11, 3, null, farbe, 2.4f)
            kasten(-6, 3, 12, 8, 1, WEISS, farbe, 2.2f)
        }
        6, 8 -> {                                                  // Lautsprecher an / aus
            form(pfad(-10, -4, -5, -4, 1, -10, 1, 10, -5, 4, -10, 4), farbe, farbe, 1.5f)
            if (nr == 6) {
                draw(Arc2D.Double(-3.0, -5.0, 8.0, 10.0, -55.0, 110.0, Arc2D.OPEN))
                draw(Arc2D.Double(-4.0, -9.0, 15.0, 18.0, -55.0, 110.0, Arc2D.OPEN))
            } else {
                linie(5, -5, 13, 5, farbe, 2.4f); linie(13, -5, 5, 5, farbe, 2.4f)
            }
        }
        7 -> {
            draw(Arc2D.Double(-6.0, -12.0, 12.0, 14.0, 0.0, 180.0, Arc2D.OPEN))
            kasten(-9, -4, 18, 14, 3, farbe, farbe, 1.5f)
        }
        9 -> {                                                     // Spiele: Würfel
            kasten(-10, -10, 20, 20, 5, null, farbe, 2.4f)
            kreis(-4.5, -4.5, 1.9, farbe); kreis(4.5, 4.5, 1.9, farbe); kreis(0, 0, 1.9, farbe)
            kreis(4.5, -4.5, 1.9, farbe); kreis(-4.5, 4.5, 1.9, farbe)
        }
        10 -> {                                                    // Malen: Stift
            form(pfad(-10, 10, -8, 3, 5, -10, 10, -5, -3, 8), null, farbe, 2.4f)
            linie(2, -7, 7, -2, farbe, 2.2f)
        }
    }
}
