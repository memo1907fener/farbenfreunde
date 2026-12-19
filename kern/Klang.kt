// Farbenfreunde – Geräusche: kurze Töne und Tierlaute, die direkt im Programm berechnet werden.
// Das Abspielen selbst übernimmt die jeweilige Plattform (tonAusgabe).

import kotlin.math.PI
import kotlin.math.exp
import kotlin.math.min
import kotlin.math.sin
import kotlin.random.Random

object Klang {
    var an = true
    const val RATE = 22050          // Abtastrate aller Töne: 16 Bit, ein Kanal

    /** Baut einen Ton aus Teilen: (Anfangsfrequenz, Endfrequenz, Dauer in Millisekunden). */
    private fun ton(vararg teile: Triple<Double, Double, Int>, laut: Double = 0.22): ByteArray {
        val werte = ArrayList<Short>()
        for ((von, bis, ms) in teile) {
            val n = RATE * ms / 1000
            var phase = 0.0
            for (i in 0 until n) {
                val t = i / n.toDouble()
                phase += 2 * PI * (von + (bis - von) * t) / RATE
                val huelle = minOf(1.0, i / (RATE * 0.004)) * exp(-3.2 * t)
                werte.add((sin(phase) * huelle * laut * Short.MAX_VALUE).toInt().toShort())
            }
        }
        val bytes = ByteArray(werte.size * 2)
        for ((i, w) in werte.withIndex()) {
            bytes[i * 2] = (w.toInt() and 0xFF).toByte()
            bytes[i * 2 + 1] = ((w.toInt() shr 8) and 0xFF).toByte()
        }
        return bytes
    }

    private val plopTon = ton(Triple(540.0, 260.0, 80))
    private val dingTon = ton(Triple(880.0, 880.0, 130), Triple(1320.0, 1320.0, 320))
    private val glitzerTon = ton(Triple(1568.0, 1568.0, 70), Triple(2093.0, 2093.0, 70), Triple(2637.0, 2637.0, 160), laut = 0.14)
    private val wuschTon = ton(Triple(760.0, 180.0, 240), laut = 0.16)

    /** Zählt alle Geräusche mit – so merkt die Oberfläche, ob ein Knopf schon selbst einen Ton gemacht hat. */
    var zaehler = 0
        private set

    private fun spiele(daten: ByteArray) {
        zaehler++
        if (an) tonAusgabe(daten)
    }

    // ---- Tiergeräusche: kleine, im Programm berechnete Trickfilm-Laute ----------

    /** Ein Laut mit Obertönen; [freq] und [huelle] bekommen die Zeit von 0 bis 1. */
    private fun laut(ms: Int, laut: Double, obertoene: DoubleArray, rausch: Double = 0.0,
                     freq: (Double) -> Double, huelle: (Double) -> Double): ShortArray {
        val n = RATE * ms / 1000
        val aus = ShortArray(n)
        val z = Random(1)
        val summe = obertoene.sum()
        var phase = 0.0
        for (i in 0 until n) {
            val t = i / n.toDouble()
            phase += 2 * PI * freq(t) / RATE
            var s = 0.0
            for (k in obertoene.indices) s += obertoene[k] * sin(phase * (k + 1))
            s = s / summe * (1 - rausch) + (z.nextDouble() * 2 - 1) * rausch
            aus[i] = (s * huelle(t) * laut * Short.MAX_VALUE).toInt().coerceIn(-32767, 32767).toShort()
        }
        return aus
    }

    private fun stille(ms: Int) = ShortArray(RATE * ms / 1000)

    /** Weich an- und abschwellen: [an] und [ab] sind Anteile der Dauer. */
    private fun bogen(t: Double, an: Double, ab: Double) = min(1.0, t / an) * min(1.0, (1 - t) / ab)

    private fun zusammen(vararg teile: ShortArray): ByteArray {
        val bytes = ByteArray(teile.sumOf { it.size } * 2)
        var i = 0
        for (teil in teile) for (w in teil) {
            bytes[i++] = (w.toInt() and 0xFF).toByte()
            bytes[i++] = ((w.toInt() shr 8) and 0xFF).toByte()
        }
        return bytes
    }

    private val tierToene: List<ByteArray> by lazy {
        val voll = doubleArrayOf(1.0, 0.7, 0.9, 0.5, 0.35, 0.2)
        fun wuff() = laut(130, 0.34, doubleArrayOf(1.0, 0.9, 0.8, 0.7, 0.5, 0.4, 0.3), 0.22,
            { t -> 330 - 150 * t }, { t -> bogen(t, 0.06, 0.5) })
        fun blubb(f: Double) = laut(90, 0.25, doubleArrayOf(1.0), 0.0, { t -> f + 500 * t }, { t -> bogen(t, 0.1, 0.4) })
        fun piep(ms: Int) = laut(ms, 0.2, doubleArrayOf(1.0, 0.2), 0.0,
            { t -> 2600 + 1500 * sin(PI * t) }, { t -> bogen(t, 0.15, 0.3) })
        fun hopp() = laut(150, 0.25, doubleArrayOf(1.0, 0.4), 0.0, { t -> 280 + 420 * t * t }, { t -> bogen(t, 0.06, 0.4) })
        listOf(
            // Katze: "Mi-au" – der Ton steigt an und fällt wieder
            zusammen(laut(620, 0.28, voll, 0.0,
                { t -> 520 + 330 * sin(PI * min(1.0, t * 1.25)) - 120 * t }, { t -> bogen(t, 0.12, 0.45) })),
            // Hund: zweimal "Wuff"
            zusammen(wuff(), stille(110), wuff()),
            // Fisch: drei Blubberblasen
            zusammen(blubb(350.0), stille(60), blubb(450.0), stille(60), blubb(600.0)),
            // Schmetterling: leises Flattern
            zusammen(laut(520, 0.12, doubleArrayOf(1.0, 0.3), 0.0,
                { t -> 1300 + 250 * sin(2 * PI * 3 * t) }, { t -> bogen(t, 0.1, 0.3) * (0.55 + 0.45 * sin(2 * PI * 14 * t)) })),
            // Vogel: "Piep, piep, pieeep"
            zusammen(piep(95), stille(70), piep(95), stille(70), piep(170)),
            // Hase: zwei Hüpfer
            zusammen(hopp(), stille(90), hopp()),
            // Schildkröte: zwei langsame, tiefe Töne
            zusammen(laut(260, 0.28, doubleArrayOf(1.0, 0.5, 0.25), 0.0, { t -> 190 - 30 * t }, { t -> bogen(t, 0.1, 0.4) }),
                stille(120),
                laut(300, 0.28, doubleArrayOf(1.0, 0.5, 0.25), 0.0, { t -> 150 - 20 * t }, { t -> bogen(t, 0.1, 0.5) })),
            // Marienkäfer: kurzes Summen
            zusammen(laut(420, 0.14, doubleArrayOf(1.0, 0.8, 0.6, 0.5, 0.4), 0.0,
                { t -> 230 + 25 * sin(2 * PI * 5 * t) }, { t -> bogen(t, 0.1, 0.3) * (0.6 + 0.4 * sin(2 * PI * 38 * t)) })),
        )
    }

    // ---- Töne für das Xylophon ------------------------------------------------------
    private val noten = HashMap<Int, ByteArray>()

    /** Ein kurzer, heller Klangstab-Ton mit der Frequenz [hz]. */
    fun note(hz: Double) = spiele(noten.getOrPut((hz * 10).toInt()) {
        zusammen(laut(520, 0.3, doubleArrayOf(1.0, 0.0, 0.3, 0.1), 0.0, { hz }, { t -> min(1.0, t / 0.01) * exp(-5.5 * t) }))
    })

    /** Nur zum Prüfen: die Rohdaten eines Tiergeräuschs. */
    fun tierDaten(nr: Int) = tierToene[nr]

    fun tier(nr: Int) = spiele(tierToene[nr])
    fun plop() = spiele(plopTon)
    fun ding() = spiele(dingTon)
    fun glitzer() = spiele(glitzerTon)
    fun wusch() = spiele(wuschTon)
}
