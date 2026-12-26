// Farbenfreunde – Drucken auf Bondruckern (Thermodrucker mit 80-mm-Rolle).
//
// Ein Thermodrucker kennt nur Schwarz und Weiß. Darum wird das Bild auf Druckpunkte verkleinert und die
// Farben werden zu feinen Punktmustern (Fehlerverteilung nach Floyd-Steinberg). Heraus kommt eine
// Befehlsfolge in ESC/POS, der gemeinsamen Sprache fast aller Bondrucker.

import java.awt.image.BufferedImage
import kotlin.math.pow
import kotlin.math.roundToInt

/** Druckbare Breite einer 80-mm-Rolle: 72 mm mit 8 Punkten je Millimeter. */
const val BON_BREITE = 576

/** Ein druckfertiges Bild: true = schwarzer Punkt. */
class Bon(val breite: Int, val hoehe: Int, val punkte: BooleanArray)

/** Macht aus [b] Druckpunkte. [gross]: um 90 Grad gedreht, dann läuft die lange Seite die Rolle entlang. */
fun bonBild(b: BufferedImage, gross: Boolean): Bon {
    val p = pixelLesen(b)
    val qb = b.width; val qh = b.height
    val w = BON_BREITE
    val h = if (gross) (w.toDouble() * qb / qh).roundToInt() else (w.toDouble() * qh / qb).roundToInt()
    // Umrisse werden satt schwarz; Thermopapier wird dunkler als der Bildschirm, darum die Mitteltöne aufhellen
    val hell = FloatArray(256) { (255 * (maxOf(0, it - 56) / 199.0).pow(0.72)).toFloat() }
    val grau = FloatArray(w * h)
    for (y in 0 until h) for (x in 0 until w) {
        // das Rechteck im Bild, das dieser Druckpunkt abdeckt
        val x0: Int; val x1: Int; val y0: Int; val y1: Int
        if (gross) {
            x0 = y * qb / h; x1 = maxOf(x0 + 1, (y + 1) * qb / h)
            y0 = (w - 1 - x) * qh / w; y1 = maxOf(y0 + 1, (w - x) * qh / w)
        } else {
            x0 = x * qb / w; x1 = maxOf(x0 + 1, (x + 1) * qb / w)
            y0 = y * qh / h; y1 = maxOf(y0 + 1, (y + 1) * qh / h)
        }
        var summe = 0; var n = 0
        for (sy in y0 until y1) for (sx in x0 until x1) {
            val v = p[sy * qb + sx]
            summe += (((v shr 16) and 255) * 299 + ((v shr 8) and 255) * 587 + (v and 255) * 114) / 1000
            n++
        }
        grau[y * w + x] = hell[summe / n]
    }
    val punkte = BooleanArray(w * h)
    for (y in 0 until h) {
        val r = if (y % 2 == 0) 1 else -1                       // hin und her, sonst entstehen schräge Muster
        var x = if (r == 1) 0 else w - 1
        while (x in 0 until w) {
            val i = y * w + x
            val schwarz = grau[i] < 128f
            punkte[i] = schwarz
            val f = grau[i] - if (schwarz) 0f else 255f
            if (x + r in 0 until w) grau[i + r] += f * 7 / 16
            if (y + 1 < h) {
                if (x - r in 0 until w) grau[i + w - r] += f * 3 / 16
                grau[i + w] += f * 5 / 16
                if (x + r in 0 until w) grau[i + w + r] += f / 16
            }
            x += r
        }
    }
    return Bon(w, h, punkte)
}

/** Die Befehle für den Drucker: zurücksetzen, Bild in Streifen, Papier vorschieben, abschneiden. */
fun bonDaten(bon: Bon): ByteArray {
    val zeile = (bon.breite + 7) / 8
    val streifen = 128                                          // kleine Streifen, damit der Druckerspeicher reicht
    val anzahl = (bon.hoehe + streifen - 1) / streifen
    val aus = ByteArray(2 + anzahl * 8 + zeile * bon.hoehe + 7)
    var n = 0
    fun schreib(vararg w: Int) { for (v in w) aus[n++] = v.toByte() }
    schreib(0x1B, 0x40)                                         // ESC @     zurücksetzen
    var y = 0
    while (y < bon.hoehe) {
        val h = minOf(streifen, bon.hoehe - y)
        schreib(0x1D, 0x76, 0x30, 0, zeile and 255, zeile shr 8, h and 255, h shr 8)      // GS v 0  Rasterbild
        for (sy in y until y + h) for (bx in 0 until zeile) {
            var v = 0
            for (bit in 0 until 8) {
                val x = bx * 8 + bit
                if (x < bon.breite && bon.punkte[sy * bon.breite + x]) v = v or (0x80 shr bit)
            }
            aus[n++] = v.toByte()
        }
        y += h
    }
    schreib(0x1B, 0x64, 4)                                      // ESC d 4   vier Zeilen vorschieben
    schreib(0x1D, 0x56, 66, 0)                                  // GS V      abschneiden (ohne Messer passiert nichts)
    return aus
}

/** So sieht der Bon aus – für die Vorschau. */
fun bonVorschau(bon: Bon): BufferedImage {
    val b = BufferedImage(bon.breite, bon.hoehe, BufferedImage.TYPE_INT_RGB)
    val p = pixelLesen(b)
    for (i in p.indices) p[i] = if (bon.punkte[i]) 0xFF2A2830.toInt() else 0xFFFDFCF8.toInt()
    pixelSchreiben(b, p)
    return b
}
