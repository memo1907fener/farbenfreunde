// Farbenfreunde – Zeichenhelfer, Farben und Texte, die überall gebraucht werden.

import java.awt.BasicStroke
import java.awt.Color
import java.awt.Font
import java.awt.Graphics2D
import java.awt.Paint
import java.awt.RenderingHints
import java.awt.Shape
import java.awt.geom.Area
import java.awt.geom.Ellipse2D
import java.awt.geom.Line2D
import java.awt.geom.Path2D
import java.awt.geom.RoundRectangle2D
import kotlin.math.cos
import kotlin.math.sin

/** Was die Oberfläche von ihrem Fenster braucht (Windows-Fenster oder Handy-Bildschirm). */
interface Gastgeber {
    val breite: Int
    val hoehe: Int
    fun neuZeichnen()
    fun neuZeichnen(x: Int, y: Int, b: Int, h: Int)
}

/** Ein gespeichertes Bild in „Meine Bilder“. */
class BildEintrag(val name: String, val zeit: Long)

fun bogenmass(grad: Double) = grad * kotlin.math.PI / 180
fun gradmass(bogen: Double) = bogen * 180 / kotlin.math.PI
fun vorzeichen(n: Int) = if (n > 0) 1 else if (n < 0) -1 else 0

/** Zufallszahl mit Glockenkurve (Mittel 0, Streuung 1). */
fun kotlin.random.Random.nextGaussian(): Double {
    var u = 0.0
    while (u < 1e-12) u = nextDouble()
    return kotlin.math.sqrt(-2 * kotlin.math.ln(u)) * cos(2 * kotlin.math.PI * nextDouble())
}

const val LINKS = 0
const val MITTE = 1
const val RECHTS = 2

/** Schriftart der Oberfläche; wird beim Start auf "Segoe UI" gesetzt, wenn Windows sie hat. */
var SCHRIFT: String = Font.SANS_SERIF

fun c(hex: Int, alpha: Int = 255) =
    Color((hex shr 16) and 0xFF, (hex shr 8) and 0xFF, hex and 0xFF, alpha)

val TINTE = c(0x2B2540)
val TINTE_HELL = c(0x6B6485)
val PAPIER = c(0xFFF6E5)
val WEISS: Color = Color.WHITE
val AKZENT = c(0x6C4DF2)

val REGENBOGEN = listOf(c(0xE53935), c(0xFB8C00), c(0xFDD835), c(0x43A047), c(0x1E88E5), c(0x8E24AA))

/** Ein Name mit dem Satz, den Kleks dazu spricht. */
class Eintrag(val name: String, val spruch: String)

class Malfarbe(val name: String, val farbe: Color, val spruch: String)

val PALETTE = listOf(
    Malfarbe("Rot", c(0xE53935), "Wie eine süße Erdbeere."),
    Malfarbe("Orange", c(0xFB8C00), "Wie eine saftige Karotte."),
    Malfarbe("Gelb", c(0xFDD835), "Wie die warme Sonne."),
    Malfarbe("Hellgrün", c(0x8BC34A), "Wie ein junges Blatt."),
    Malfarbe("Grün", c(0x2E7D32), "Wie ein Tannenbaum."),
    Malfarbe("Türkis", c(0x00ACC1), "Wie das Meer am Strand."),
    Malfarbe("Blau", c(0x1E50C8), "Wie der Abendhimmel."),
    Malfarbe("Lila", c(0x8E44AD), "Wie eine Pflaume."),
    Malfarbe("Rosa", c(0xF48FB1), "Wie ein Flamingo."),
    Malfarbe("Braun", c(0x795548), "Wie ein Teddybär."),
    Malfarbe("Schwarz", c(0x222222), "Wie die Nacht."),
)

val WERKZEUGE = listOf(
    Eintrag("Buntstift", "Für feine, bunte Striche."),
    Eintrag("Pinsel", "Schön dick und weich."),
    Eintrag("Kreide", "Kritzelig wie auf der Straße."),
    Eintrag("Filzstift", "Der leuchtet richtig schön."),
    Eintrag("Sprühdose", "Pssst! Lauter kleine Pünktchen."),
    Eintrag("Regenbogen", "Alle Farben auf einmal!"),
    Eintrag("Glitzer", "Es funkelt und glitzert."),
    Eintrag("Fülleimer", "Tipp auf eine Fläche, dann wird sie bunt."),
    Eintrag("Radierer", "Weg ist es wieder!"),
    Eintrag("Zauberstab", "Simsalabim! Sterne und Herzen."),
    Eintrag("Muster", "Lauter kleine Stempel. Tipp noch mal für ein anderes Muster."),
    Eintrag("Hand", "Fass etwas an und schieb es herum."),
)
val WERKZEUG_GRUND = listOf(
    c(0xFFE0DE), c(0xDDEBFF), c(0xFFF3C4), c(0xDFF5D8), c(0xD6F4F7),
    c(0xF1E3FF), c(0xFFE0EF), c(0xE3ECF5), c(0xFFE7D1), c(0xE7E3FF),
    c(0xFFE9B8), c(0xDFF5D8),
)
/** Reihenfolge der Werkzeuge in der linken Leiste (Nummern aus WERKZEUGE). */
val WERKZEUG_REIHE = listOf(0, 1, 2, 3, 4, 5, 6, 10, 9, 7, 8, 11)
const val W_FUELLEIMER = 7
const val W_RADIERER = 8
const val W_MUSTER = 10
const val W_HAND = 11

val MUSTER = listOf(
    Eintrag("Herzen", "Ganz viele Herzen."),
    Eintrag("Sterne", "Ein Sternenhimmel."),
    Eintrag("Pfoten", "Tapp, tapp, tapp."),
    Eintrag("Fußspuren", "Wer ist hier gelaufen?"),
    Eintrag("Blumen", "Eine Blumenwiese."),
    Eintrag("Punkte", "Punkt, Punkt, Punkt."),
)
val SPIEGEL = listOf(
    Eintrag("Spiegel aus", "Jetzt malst du wieder ganz normal."),
    Eintrag("Spiegel an!", "Was du links malst, erscheint auch rechts."),
    Eintrag("Kaleidoskop!", "Jetzt wird es rund und bunt."),
)

val FORMEN = listOf(
    Eintrag("Kreis", "Rund wie ein Ball."),
    Eintrag("Quadrat", "Vier gleiche Seiten."),
    Eintrag("Dreieck", "Drei Ecken hat es."),
    Eintrag("Stern", "Er funkelt am Himmel."),
    Eintrag("Herz", "Für jemanden, den du lieb hast."),
    Eintrag("Raute", "Wie ein Drachen im Wind."),
    Eintrag("Mond", "Er leuchtet in der Nacht."),
    Eintrag("Wolke", "Weich und flauschig."),
)
val TIERE = listOf(
    Eintrag("Katze", "Miau! Mal mich bunt an!"),
    Eintrag("Hund", "Wau, wau! Spielst du mit mir?"),
    Eintrag("Fisch", "Blubb, blubb! Ich schwimme gern."),
    Eintrag("Schmetterling", "Ich flattere von Blume zu Blume."),
    Eintrag("Vogel", "Piep, piep! Ich singe dir ein Lied."),
    Eintrag("Hase", "Hoppel, hoppel! Ich mag Karotten."),
    Eintrag("Schildkröte", "Immer schön langsam."),
    Eintrag("Marienkäfer", "Ich bringe dir Glück!"),
)
val WELTEN = listOf(
    Eintrag("Leeres Blatt", "Hier ist Platz für alles."),
    Eintrag("Wiese", "Hier scheint die Sonne."),
    Eintrag("Meer", "Hör mal, wie die Wellen rauschen."),
    Eintrag("Weltraum", "Drei, zwei, eins, los!"),
    Eintrag("Winter", "Brrr, es schneit!"),
    Eintrag("Wüste", "Puh, ist das heiß hier."),
    Eintrag("Nacht", "Psst, alle schlafen schon."),
    Eintrag("Unterwasser", "Blubb! Hier wohnen die Fische."),
)
val STICKER = listOf(
    Eintrag("Sonne", "Sie macht alles hell."),
    Eintrag("Wolke", "Vielleicht regnet es gleich."),
    Eintrag("Blume", "Die duftet aber gut."),
    Eintrag("Baum", "Groß und stark."),
    Eintrag("Haus", "Wer wohnt wohl darin?"),
    Eintrag("Herz", "Ganz viel Liebe."),
    Eintrag("Stern", "Wünsch dir was!"),
    Eintrag("Regenbogen", "So viele Farben!"),
    // Belohnungs-Sticker: werden mit Sternen aus den Spielen freigeschaltet
    Eintrag("Krone", "Für Königinnen und Könige."),
    Eintrag("Rakete", "Ab in den Weltraum!"),
    Eintrag("Luftballon", "Halt ihn gut fest!"),
    Eintrag("Eis", "Mmh, lecker!"),
    Eintrag("Auto", "Brumm, brumm!"),
    Eintrag("Pokal", "Für den ersten Platz."),
    Eintrag("Diamant", "Der funkelt aber!"),
    Eintrag("Geschenk", "Was ist wohl drin?"),
)
/** So viele Sterne braucht man für die Belohnungs-Sticker 8 bis 15. */
val BELOHNUNG_AB = listOf(1, 3, 5, 8, 11, 15, 19, 24)

/** Artikel zu jedem Tier und ein Hinweis, der den Satz „Das gesuchte Tier …“ fortsetzt (Reihenfolge wie TIERE). */
val ARTIKEL = listOf("die", "der", "der", "der", "der", "der", "die", "der")
/** „Wir suchen …“ und „der Schatten …“ zu jedem Tier. */
val TIER_WEN = listOf("die Katze", "den Hund", "den Fisch", "den Schmetterling", "den Vogel", "den Hasen", "die Schildkröte", "den Marienkäfer")
val TIER_WESSEN = listOf("der Katze", "des Hundes", "des Fisches", "des Schmetterlings", "des Vogels", "des Hasen", "der Schildkröte", "des Marienkäfers")
val TIER_MEHRZAHL = listOf("Katzen", "Hunde", "Fische", "Schmetterlinge", "Vögel", "Hasen", "Schildkröten", "Marienkäfer")
val TIER_EINS = listOf("eine Katze", "ein Hund", "ein Fisch", "ein Schmetterling", "ein Vogel", "ein Hase", "eine Schildkröte", "ein Marienkäfer")
val ZAHLWORT = listOf("Null", "Eins", "Zwei", "Drei", "Vier", "Fünf", "Sechs", "Sieben", "Acht", "Neun", "Zehn",
    "Elf", "Zwölf", "Dreizehn", "Vierzehn", "Fünfzehn", "Sechzehn", "Siebzehn", "Achtzehn", "Neunzehn", "Zwanzig")
val RAETSEL = listOf(
    "macht Miau und schnurrt gern.",
    "macht Wau, wau und wedelt mit dem Schwanz.",
    "macht Blubb und wohnt im Wasser.",
    "flattert leise von Blume zu Blume.",
    "macht Piep, piep und kann fliegen.",
    "hoppelt und hat lange Ohren.",
    "ist ganz langsam und trägt sein Haus auf dem Rücken.",
    "summt, ist rot und hat schwarze Punkte.",
)

// ---------------------------------------------------------------------------

fun schoen(g: Graphics2D) {
    g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON)
    g.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON)
    g.setRenderingHint(RenderingHints.KEY_STROKE_CONTROL, RenderingHints.VALUE_STROKE_PURE)
    g.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BILINEAR)
}

fun strich(dicke: Float) = BasicStroke(dicke, BasicStroke.CAP_ROUND, BasicStroke.JOIN_ROUND)

fun Graphics2D.form(s: Shape, fuell: Paint?, rand: Color? = TINTE, dicke: Float = 2f) {
    if (fuell != null) { paint = fuell; fill(s) }
    if (rand != null) { color = rand; stroke = strich(dicke); draw(s) }
}

fun Graphics2D.kasten(x: Number, y: Number, b: Number, h: Number, r: Number,
                      fuell: Paint?, rand: Color? = null, dicke: Float = 2f) =
    form(RoundRectangle2D.Double(x.toDouble(), y.toDouble(), b.toDouble(), h.toDouble(),
        r.toDouble() * 2, r.toDouble() * 2), fuell, rand, dicke)

fun Graphics2D.oval(cx: Number, cy: Number, rx: Number, ry: Number,
                    fuell: Paint?, rand: Color? = null, dicke: Float = 2f) =
    form(Ellipse2D.Double(cx.toDouble() - rx.toDouble(), cy.toDouble() - ry.toDouble(),
        rx.toDouble() * 2, ry.toDouble() * 2), fuell, rand, dicke)

fun Graphics2D.kreis(cx: Number, cy: Number, r: Number,
                     fuell: Paint?, rand: Color? = null, dicke: Float = 2f) =
    oval(cx, cy, r, r, fuell, rand, dicke)

fun Graphics2D.linie(x1: Number, y1: Number, x2: Number, y2: Number, farbe: Color = TINTE, dicke: Float = 2f) {
    color = farbe; stroke = strich(dicke)
    draw(Line2D.Double(x1.toDouble(), y1.toDouble(), x2.toDouble(), y2.toDouble()))
}

fun pfad(vararg p: Number, zu: Boolean = true): Path2D.Double {
    val w = Path2D.Double()
    w.moveTo(p[0].toDouble(), p[1].toDouble())
    var i = 2
    while (i < p.size) { w.lineTo(p[i].toDouble(), p[i + 1].toDouble()); i += 2 }
    if (zu) w.closePath()
    return w
}

fun stern(cx: Double, cy: Double, aussen: Double, innen: Double, zacken: Int = 5): Path2D.Double {
    val w = Path2D.Double()
    for (i in 0 until zacken * 2) {
        val r = if (i % 2 == 0) aussen else innen
        val a = kotlin.math.PI * i / zacken - kotlin.math.PI / 2
        val x = cx + r * cos(a); val y = cy + r * sin(a)
        if (i == 0) w.moveTo(x, y) else w.lineTo(x, y)
    }
    w.closePath()
    return w
}

fun herz(cx: Double, cy: Double, s: Double): Path2D.Double {
    val p = Path2D.Double()
    p.moveTo(cx, cy + s * 0.9)
    p.curveTo(cx - s * 1.5, cy - s * 0.1, cx - s * 0.75, cy - s * 1.15, cx, cy - s * 0.35)
    p.curveTo(cx + s * 0.75, cy - s * 1.15, cx + s * 1.5, cy - s * 0.1, cx, cy + s * 0.9)
    p.closePath()
    return p
}

fun wolkenForm(s: Double): Area {
    val a = Area(Ellipse2D.Double(-s, -s * 0.15, s * 0.95, s * 0.75))
    a.add(Area(Ellipse2D.Double(-s * 0.55, -s * 0.62, s * 1.1, s * 1.0)))
    a.add(Area(Ellipse2D.Double(s * 0.05, -s * 0.15, s * 0.95, s * 0.75)))
    a.add(Area(RoundRectangle2D.Double(-s * 0.72, s * 0.1, s * 1.44, s * 0.5, s * 0.5, s * 0.5)))
    return a
}

fun Graphics2D.textBreite(s: String, groesse: Int, fett: Boolean = true): Int {
    font = Font(SCHRIFT, if (fett) Font.BOLD else Font.PLAIN, groesse)
    return fontMetrics.stringWidth(s)
}

/** Schreibt Text; wird er breiter als [maxBreite], verkleinert sich die Schrift. */
fun Graphics2D.text(s: String, x: Number, y: Number, groesse: Int, farbe: Color = TINTE,
                    fett: Boolean = true, ausrichtung: Int = LINKS, maxBreite: Int = 0): Int {
    var g = groesse
    var b = textBreite(s, g, fett)
    while (maxBreite > 0 && b > maxBreite && g > 8) { g--; b = textBreite(s, g, fett) }
    val px = when (ausrichtung) {
        MITTE -> x.toDouble() - b / 2.0
        RECHTS -> x.toDouble() - b
        else -> x.toDouble()
    }
    color = farbe
    drawString(s, px.toFloat(), y.toFloat())
    return b
}

inline fun Graphics2D.lokal(cx: Number, cy: Number, grad: Double = 0.0, massstab: Double = 1.0, block: () -> Unit) {
    val alt = transform
    translate(cx.toDouble(), cy.toDouble())
    if (grad != 0.0) rotate(bogenmass(grad))
    if (massstab != 1.0) scale(massstab, massstab)
    block()
    transform = alt
}

fun Graphics2D.karte(x: Number, y: Number, b: Number, h: Number, r: Number = 22, fuell: Paint = WEISS) {
    kasten(x.toDouble() + 1, y.toDouble() + 5, b, h, r, c(0x7A5C2E, 28))
    kasten(x.toDouble(), y.toDouble() + 2, b, h, r, c(0x7A5C2E, 22))
    kasten(x, y, b, h, r, fuell)
}

fun Graphics2D.sprechblase(x: Number, y: Number, b: Number, h: Number, spitze: Path2D) {
    val blase = Area(RoundRectangle2D.Double(x.toDouble(), y.toDouble(), b.toDouble(), h.toDouble(), 36.0, 36.0))
    blase.add(Area(spitze))
    form(blase, WEISS, TINTE, 3f)
}
