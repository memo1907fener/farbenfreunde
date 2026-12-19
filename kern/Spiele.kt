// Farbenfreunde – die Spielewiese: Spielauswahl, Sterne, Belohnungen und die einzelnen Spiele.
//
//  Jedes Spiel zeichnet sich in die Spielfläche (SX, SY, SB, SH) und bekommt Maus-
//  ereignisse in denselben Maßen wie die übrige Oberfläche. Die Spielewiese zählt
//  eine eigene Uhr (zeit, in Millisekunden) – so laufen Bewegungen überall gleich
//  schnell und lassen sich im Probelauf Schritt für Schritt abspielen.
//
//  Grundsätze: kein Verlieren, kein Zeitdruck; bei einem Fehler hilft Kleks weiter.

import java.awt.AlphaComposite
import java.awt.Color
import java.awt.GradientPaint
import java.awt.Graphics2D
import java.awt.geom.AffineTransform
import java.awt.geom.Path2D
import java.awt.geom.Rectangle2D
import java.awt.geom.RoundRectangle2D
import java.awt.image.BufferedImage
import kotlin.random.Random
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

const val SX = 16.0                 // Spielfläche: links, oben, Breite, Höhe
const val SY = 100.0
const val SB = 1568.0
const val SH = 700.0

abstract class Spiel(val w: Spielwiese) {
    abstract val name: String
    abstract val stufen: List<String>
    var stufe = 0

    /** Beginnt eine neue Runde. */
    abstract fun start()
    /** Kleks erklärt noch einmal, was zu tun ist. */
    abstract fun hilfe()
    /** Zeichnet das Spiel in die Spielfläche. */
    abstract fun male(g: Graphics2D)
    /** Kleines Bild für die Spielauswahl, gezeichnet um den Nullpunkt (etwa -90..90). */
    abstract fun vorschau(g: Graphics2D)

    /** Zusätzlicher Knopf in der Feier (Beschriftung und Aktion), falls das Spiel einen braucht. */
    open val feierKnopf: Pair<String, () -> Unit>? = null

    open fun stufeGeaendert() = start()
    open fun druck(x: Double, y: Double) {}
    open fun zieh(x: Double, y: Double) {}
    open fun los() {}
    /** Wird laufend aufgerufen; true heißt: bitte neu zeichnen. */
    open fun tick(): Boolean = false
}

// ---------------------------------------------------------------------------
//  Die Spielewiese
// ---------------------------------------------------------------------------

class Spielwiese(val app: MalApp) {
    val spiele: List<Spiel> = listOf(Memory(this), Ballons(this), Tierstimmen(this), Puzzle(this),
        Versteck(this), Schatten(this), Punkte(this), Verkleiden(this),
        Unterschiede(this), Xylophon(this), Zahlenbild(this), Labyrinth(this), Zaehlen(this))
    var aktiv: Spiel? = null
        private set
    var zeit = 0L                   // Spieluhr in Millisekunden
        private set
    var dt = 0L                     // Dauer des letzten Schritts
        private set
    var zufall: Random = Random.Default
    var sterne = 0
        private set

    // Feier nach einem geschafften Spiel
    var feierSeit = -1L
        private set
    private var feierUm = -1L
    private var feierSterne = 0
    private var feierSticker = -1

    fun ladeStand() { sterne = (Speicher.wert("sterne")?.toIntOrNull() ?: 0).coerceIn(0, 9999) }

    private fun speichereStand() = Speicher.setzeWert("sterne", sterne.toString())

    /** Setzt die Sterne zurück (aus den Einstellungen). */
    fun loescheStand() { sterne = 0; speichereStand() }

    /** Die Sticker 0–7 gibt es immer, 8–15 werden mit Sternen gewonnen. */
    fun freigeschaltet(sticker: Int) = sticker < 8 || sterne >= BELOHNUNG_AB[sticker - 8]

    val belegt get() = feierUm >= 0 || feierSeit >= 0

    fun betreten() {
        aktiv = null; feierSeit = -1; feierUm = -1
        app.sag("Spielewiese", "Such dir ein Spiel aus!")
    }

    fun oeffne(s: Spiel) {
        aktiv = s; feierSeit = -1; feierUm = -1
        s.start()
    }

    fun hilfe() = aktiv?.hilfe() ?: app.sag("Spielewiese", "Such dir ein Spiel aus!")

    /** Ein Spiel meldet: geschafft! Nach einer kurzen Pause wird gefeiert. */
    fun geschafft(inMs: Long = 800) { if (feierUm < 0) feierUm = zeit + inMs }

    private fun feiere() {
        val s = aktiv ?: return
        val vorher = sterne
        feierSterne = 1 + s.stufe
        sterne += feierSterne
        speichereStand()
        feierSticker = (8..15).firstOrNull { vorher < BELOHNUNG_AB[it - 8] && sterne >= BELOHNUNG_AB[it - 8] } ?: -1
        feierSeit = zeit
        Klang.ding()
        app.sag("Geschafft!", when {
            feierSticker >= 0 -> "Du bekommst einen neuen Sticker: ${STICKER[feierSticker].name}!"
            feierSterne == 1 -> "Du bekommst einen Stern."
            else -> "Du bekommst $feierSterne Sterne."
        }, AKZENT, 500)
    }

    fun tick(schritt: Long): Boolean {
        dt = schritt
        zeit += schritt
        var neu = false
        if (feierUm >= 0 && zeit >= feierUm) { feierUm = -1; feiere(); neu = true }
        val spielNeu = aktiv?.tick() ?: false
        return neu || spielNeu || feierSeit >= 0
    }

    fun druck(x: Double, y: Double) { if (!belegt) aktiv?.druck(x, y) }
    fun zieh(x: Double, y: Double) { if (!belegt) aktiv?.zieh(x, y) }
    fun los() { aktiv?.los() }

    // ---- Zeichnen ---------------------------------------------------------------

    /** Wo die Karte eines Spiels in der Auswahl liegt. */
    fun menueFeld(i: Int): Rectangle2D {
        val n = spiele.size
        val sp = when { n <= 4 -> n; n <= 8 -> 4; else -> 5 }
        val ze = (n + sp - 1) / sp
        val b = (SB - 62 - (sp - 1) * 22) / sp
        val h = min(470.0, (SH - 150 - (ze - 1) * 18) / ze)
        val y0 = SY + 128 + (SH - 150 - (ze * h + (ze - 1) * 18)) / 2
        return Rectangle2D.Double(SX + 31 + (i % sp) * (b + 22), y0 + (i / sp) * (h + 18), b, h)
    }

    fun male(g: Graphics2D) {
        val s = aktiv
        if (s == null) maleAuswahl(g) else { g.karte(SX, SY, SB, SH, 26); s.male(g) }
        maleLeiste(g)
        if (feierSeit >= 0) maleFeier(g)
    }

    private fun maleAuswahl(g: Graphics2D) {
        g.karte(SX, SY, SB, SH, 26, c(0xFFFBF2))
        g.text("Was möchtest du spielen?", VB / 2, SY + 86, 38, TINTE, true, MITTE)
        val gruende = listOf(c(0xE7E3FF), c(0xD6F0FF), c(0xFFF3C4), c(0xDFF5D8), c(0xFFE0EF), c(0xFFE7D1), c(0xD6F4F7), c(0xF1E3FF),
            c(0xFFF3C4), c(0xFFE0DE), c(0xDFF5D8), c(0xD6F0FF), c(0xFFE0EF))
        for ((i, s) in spiele.withIndex()) {
            val f = menueFeld(i)
            g.kasten(f.x, f.y + 6, f.width, f.height, 28, c(0x7A5C2E, 40))
            g.kasten(f.x, f.y, f.width, f.height, 28, gruende[i % gruende.size], TINTE, 3f)
            val alt = g.clip                                    // die Vorschau bleibt in ihrer Karte
            g.clip(Rectangle2D.Double(f.x + 4, f.y + 4, f.width - 8, f.height - 62))
            g.lokal(f.centerX, f.y + (f.height - 46) / 2, 0.0, min(1.5, (f.height - 64) / 190)) { s.vorschau(g) }
            g.clip = alt
            g.text(s.name, f.centerX, f.y + f.height - 24, if (f.height > 400) 28 else if (f.height > 250) 24 else 20,
                TINTE, true, MITTE, f.width.toInt() - 30)
            app.knopf(RoundRectangle2D.Double(f.x, f.y, f.width, f.height, 56.0, 56.0)) { oeffne(s) }
        }
    }

    private fun wKnopf(g: Graphics2D, x: Double, y: Double, b: Double, h: Double, name: String,
                       grund: Color, aktion: () -> Unit) {
        g.kasten(x, y + 4, b, h, h / 2, c(0x1B1440, 40))
        g.kasten(x, y, b, h, h / 2, grund)
        g.text(name, x + b / 2, y + h / 2 + 7, 20, c(0x3A2F78), true, MITTE, (b - 28).toInt())
        app.knopf(RoundRectangle2D.Double(x, y, b, h, h, h), aktion)
    }

    private fun maleLeiste(g: Graphics2D) {
        g.karte(16, 816, 984, 124)
        val s = aktiv
        if (s == null) {
            g.text("Such dir ein Spiel aus!", 48, 870, 28, TINTE)
            val naechster = (8..15).firstOrNull { !freigeschaltet(it) }
            g.text(if (naechster == null) "Du hast alle Belohnungs-Sticker gewonnen!"
                   else {
                       val fehlen = BELOHNUNG_AB[naechster - 8] - sterne
                       "Noch $fehlen ${if (fehlen == 1) "Stern" else "Sterne"} bis zum Sticker „${STICKER[naechster].name}“."
                   }, 48, 906, 19, TINTE_HELL, false, LINKS, 680)
        } else {
            wKnopf(g, 36.0, 846.0, 214.0, 64.0, "Spielewiese", c(0xEDE7FF)) { betreten() }
            if (s.stufen.size > 1) wKnopf(g, 264.0, 846.0, 240.0, 64.0, "Stufe: " + s.stufen[s.stufe], c(0xFFF3B8)) {
                s.stufe = (s.stufe + 1) % s.stufen.size
                feierSeit = -1; feierUm = -1
                s.stufeGeaendert()
            }
            wKnopf(g, 518.0, 846.0, 214.0, 64.0, "Neu starten", c(0xDFF5D8)) {
                feierSeit = -1; feierUm = -1
                s.start()
            }
        }
        g.form(stern(852.0, 876.0, 34.0, 15.0), c(0xFFC107), TINTE, 3f)
        g.text(sterne.toString(), 898, 892, 40, TINTE)
    }

    private fun maleFeier(g: Graphics2D) {
        val t = (zeit - feierSeit) / 1000.0
        val alt = g.clip
        g.clip(RoundRectangle2D.Double(SX, SY, SB, SH, 52.0, 52.0))
        g.color = c(0x1B1440, 110)
        g.fill(Rectangle2D.Double(SX, SY, SB, SH))
        val z = Random(7)
        val farben = listOf(c(0xFF5A5F), c(0xFFD23F), c(0x3DDC97), c(0x4FC3F7), c(0xB388FF), c(0xFF8FB1))
        for (i in 0 until 80) {
            val x0 = SX + z.nextDouble() * SB
            val tempo = 130 + z.nextDouble() * 170
            val versatz = z.nextDouble() * (SH + 60)
            val phase = z.nextDouble() * 6.28
            val y = SY - 30 + (tempo * t + versatz) % (SH + 60)
            g.lokal(x0 + 24 * sin(t * 2 + phase), y, gradmass(t * 3 + phase)) {
                g.kasten(-7, -4, 14, 8, 2, farben[i % farben.size])
            }
        }
        g.clip = alt

        val cx = SX + SB / 2
        val oben = SY + 110
        g.karte(cx - 390, oben, 780.0, 470.0, 34, PAPIER)
        g.text("Geschafft!", cx, oben + 86, 58, AKZENT, true, MITTE)
        for (i in 0 until feierSterne) {
            val wachs = min(1.0, max(0.0, t * 3 - i * 0.6))
            val sx = cx + (i - (feierSterne - 1) / 2.0) * 110
            g.form(stern(sx, oben + 176, 50.0 * wachs, 22.0 * wachs), c(0xFFC107), TINTE, 3.5f)
        }
        if (feierSticker >= 0) {
            g.kreis(cx - 250, oben + 296, 50, WEISS, c(0xF0E2C8), 3f)
            g.sticker(feierSticker, cx - 250, oben + 296, 1.25)
            g.text("Neuer Sticker: ${STICKER[feierSticker].name}!", cx - 180, oben + 290, 28, TINTE, true, LINKS, 520)
            g.text("Beim Malen: zweimal auf „Sticker“ tippen.", cx - 180, oben + 322, 19, TINTE_HELL, false, LINKS, 520)
        } else {
            g.text("Du hast jetzt $sterne ${if (sterne == 1) "Stern" else "Sterne"}.", cx, oben + 300, 28, TINTE, true, MITTE)
        }
        val extra = aktiv?.feierKnopf
        if (extra == null) {
            wKnopf(g, cx - 270, oben + 368, 250.0, 70.0, "Noch mal", c(0xFFD23F)) { feierSeit = -1; aktiv?.start() }
            wKnopf(g, cx + 20, oben + 368, 250.0, 70.0, "Spielewiese", c(0xEDE7FF)) { betreten() }
        } else {
            wKnopf(g, cx - 350, oben + 368, 220.0, 70.0, extra.first, c(0xB9F0C8)) { feierSeit = -1; extra.second() }
            wKnopf(g, cx - 110, oben + 368, 220.0, 70.0, "Noch mal", c(0xFFD23F)) { feierSeit = -1; aktiv?.start() }
            wKnopf(g, cx + 130, oben + 368, 220.0, 70.0, "Spielewiese", c(0xEDE7FF)) { betreten() }
        }
    }
}

// ---------------------------------------------------------------------------
//  1 · Tier-Memory
// ---------------------------------------------------------------------------

class Memory(w: Spielwiese) : Spiel(w) {
    override val name = "Tier-Memory"
    override val stufen = listOf("Leicht", "Schwer")

    /** [motiv]: 0–7 ein Tier, ab 100 ein Sticker (100 + Stickernummer). */
    class Karte(val motiv: Int) { var offen = false; var gefunden = false; var drehSeit = -10_000L }

    var karten: List<Karte> = emptyList()
        private set
    private var spalten = 4
    private var zeilen = 3
    private var erste = -1
    private var zweite = -1
    private var zudeckenUm = -1L
    private var schonErklaert = false

    private val pastell = listOf(c(0xFFE9C9), c(0xDDEBFF), c(0xD6F4F7), c(0xF1E3FF), c(0xFFF3C4), c(0xFFE0EF),
        c(0xDFF5D8), c(0xFFE0DE))

    override fun start() {
        spalten = if (stufe == 0) 4 else 5
        zeilen = if (stufe == 0) 3 else 4
        val tiere = (0..7).toList()
        val motive = if (stufe == 0) tiere.shuffled(w.zufall).take(6)
                     else tiere + listOf(100, 102, 105, 106).shuffled(w.zufall).take(2)
        karten = (motive + motive).shuffled(w.zufall).map { Karte(it) }
        erste = -1; zweite = -1; zudeckenUm = -1
        hilfe()
    }

    override fun hilfe() = w.app.sag("Tier-Memory", "Deck zwei gleiche Karten auf.")

    private fun motivName(m: Int) = if (m < 100) TIERE[m].name else STICKER[m - 100].name

    fun feld(i: Int): Rectangle2D {
        val abstand = 18.0
        val kh = (SH - 60 - (zeilen - 1) * abstand) / zeilen
        val kb = min((SB - 100 - (spalten - 1) * abstand) / spalten, kh * 1.12)
        val x0 = SX + (SB - (spalten * kb + (spalten - 1) * abstand)) / 2
        return Rectangle2D.Double(x0 + (i % spalten) * (kb + abstand), SY + 30 + (i / spalten) * (kh + abstand), kb, kh)
    }

    private fun zudecken() {
        for (j in listOf(erste, zweite)) if (j >= 0) { karten[j].offen = false; karten[j].drehSeit = w.zeit }
        erste = -1; zweite = -1; zudeckenUm = -1
    }

    override fun druck(x: Double, y: Double) {
        val i = karten.indices.firstOrNull { feld(it).contains(x, y) } ?: return
        val k = karten[i]
        if (k.gefunden || k.offen) return
        if (zudeckenUm >= 0) zudecken()                     // nicht warten müssen
        k.offen = true; k.drehSeit = w.zeit
        if (k.motiv < 100) Klang.tier(k.motiv) else Klang.plop()
        if (erste < 0) { erste = i; return }
        zweite = i
        if (karten[erste].motiv == k.motiv) {
            karten[erste].gefunden = true; k.gefunden = true
            erste = -1; zweite = -1
            val n = motivName(k.motiv)
            w.app.sag("Ein Paar!", "$n und $n gehören zusammen.", AKZENT, 650)
            if (karten.all { it.gefunden }) w.geschafft(1400)
        } else {
            zudeckenUm = w.zeit + 1400
            if (!schonErklaert) { schonErklaert = true; w.app.sag("Fast!", "Merk dir, wo die Karten liegen.", AKZENT, 650) }
        }
    }

    override fun tick(): Boolean {
        if (zudeckenUm >= 0 && w.zeit >= zudeckenUm) { zudecken(); return true }
        return zudeckenUm >= 0 || karten.any { w.zeit - it.drehSeit < 320 }
    }

    private fun maleMotiv(g: Graphics2D, m: Int, s: Double) {
        if (m < 100) g.tier(m, 0, 0, s) else g.sticker(m - 100, 0, 0, s)
    }

    override fun male(g: Graphics2D) {
        for ((i, k) in karten.withIndex()) {
            val r = feld(i)
            val t = (w.zeit - k.drehSeit) / 240.0
            val vorn = if (t >= 0.5) k.offen else !k.offen
            val quetsch = if (t < 1) max(0.04, abs(1 - 2 * t)) else 1.0
            val b = r.width; val h = r.height
            g.lokal(r.centerX, r.centerY) {
                g.scale(quetsch, 1.0)
                g.kasten(-b / 2 + 2, -h / 2 + 6, b, h, 20, c(0x7A5C2E, 40))
                if (vorn) {
                    g.kasten(-b / 2, -h / 2, b, h, 20, pastell[k.motiv % pastell.size],
                        if (k.gefunden) c(0x43A047) else TINTE, if (k.gefunden) 6f else 3f)
                    maleMotiv(g, k.motiv, min(b, h) / 88)
                } else {
                    g.kasten(-b / 2, -h / 2, b, h, 20, GradientPaint(0f, (-h / 2).toFloat(), c(0x7C5CF5), 0f, (h / 2).toFloat(), c(0x4FA8E8)), TINTE, 3f)
                    g.kasten(-b / 2 + 12, -h / 2 + 12, b - 24, h - 24, 12, null, c(0xFFFFFF, 120), 3f)
                    g.form(stern(0.0, 0.0, min(b, h) * 0.24, min(b, h) * 0.105), c(0xFFD23F), TINTE, 2.5f)
                }
            }
        }
    }

    override fun vorschau(g: Graphics2D) {
        g.lokal(-38, 6, -8.0) {
            g.kasten(-44, -58, 88, 116, 12, GradientPaint(0f, -58f, c(0x7C5CF5), 0f, 58f, c(0x4FA8E8)), TINTE, 2.5f)
            g.form(stern(0.0, 0.0, 22.0, 9.5), c(0xFFD23F), TINTE, 2f)
        }
        g.lokal(40, -4, 8.0) {
            g.kasten(-44, -58, 88, 116, 12, c(0xFFE9C9), TINTE, 2.5f)
            g.tier(0, 0, 0, 1.15)
        }
    }
}

// ---------------------------------------------------------------------------
//  2 · Ballons platzen
// ---------------------------------------------------------------------------

class Ballons(w: Spielwiese) : Spiel(w) {
    override val name = "Ballons platzen"
    override val stufen = listOf("Leicht", "Schwer")

    class Ballon(val x0: Double, var y: Double, val tempo: Double, val farbe: Int, val phase: Double, val r: Double) {
        var geplatztSeit = -1L
        var wackelSeit = -1L
    }

    val ballons = ArrayList<Ballon>()
    var ziel = 0                    // gesuchte Farbe (Platz in PALETTE)
        private set
    var getroffen = 0
        private set
    var runde = 0
        private set
    private var naechsterUm = 0L

    private val farbenLeicht = listOf(0, 2, 4, 6)
    private val farbenSchwer = listOf(0, 1, 2, 4, 6, 7, 8)
    private val wieWelche = mapOf(0 to "roten", 1 to "orangen", 2 to "gelben", 4 to "grünen", 6 to "blauen", 7 to "lila", 8 to "rosa")
    private val farben get() = if (stufe == 0) farbenLeicht else farbenSchwer
    val proRunde get() = if (stufe == 0) 5 else 6
    val runden get() = if (stufe == 0) 3 else 4

    override fun start() {
        ballons.clear()
        runde = 0; ziel = -1
        naechsterUm = w.zeit
        for (i in 0 until 6) neuerBallon(SY + 180 + w.zufall.nextDouble() * (SH - 200))
        neueFarbe()
    }

    override fun hilfe() = w.app.sag(PALETTE[ziel].name + "!", "Tipp auf alle ${wieWelche[ziel]} Ballons!", PALETTE[ziel].farbe)

    private fun neueFarbe() {
        ziel = farben.filter { it != ziel }.let { it[w.zufall.nextInt(it.size)] }
        getroffen = 0
        hilfe()
    }

    private fun neuerBallon(y: Double) {
        val z = w.zufall
        val gibtZiel = ballons.any { it.farbe == ziel && it.geplatztSeit < 0 && it.y > SY + 150 }
        val farbe = if (ziel >= 0 && (!gibtZiel || z.nextDouble() < 0.4)) ziel else farben[z.nextInt(farben.size)]
        val tempo = if (stufe == 0) 55 + z.nextDouble() * 30 else 80 + z.nextDouble() * 45
        ballons.add(Ballon(SX + 90 + z.nextDouble() * (SB - 180), y, tempo, farbe, z.nextDouble() * 6.28, 50 + z.nextDouble() * 12))
    }

    fun ort(b: Ballon) = Pair(b.x0 + 18 * sin(w.zeit / 700.0 + b.phase), b.y)

    override fun tick(): Boolean {
        if (w.zeit >= naechsterUm) {
            neuerBallon(SY + SH + 80)
            naechsterUm = w.zeit + (if (stufe == 0) 850 else 620) + w.zufall.nextInt(300)
        }
        for (b in ballons) if (b.geplatztSeit < 0) b.y -= b.tempo * w.dt / 1000.0
        ballons.removeAll { it.y < SY - 110 || (it.geplatztSeit >= 0 && w.zeit - it.geplatztSeit > 380) }
        return true
    }

    override fun druck(x: Double, y: Double) {
        for (b in ballons.reversed()) {
            if (b.geplatztSeit >= 0) continue
            val (bx, by) = ort(b)
            val dx = (x - bx) / (b.r * 0.95); val dy = (y - by) / (b.r * 1.12)
            if (dx * dx + dy * dy > 1) continue
            if (b.farbe == ziel) {
                b.geplatztSeit = w.zeit
                Klang.plop()
                getroffen++
                if (getroffen >= proRunde) {
                    runde++
                    if (runde >= runden) w.geschafft() else neueFarbe()
                }
            } else {
                b.wackelSeit = w.zeit
                w.app.sag("Das ist ${PALETTE[b.farbe].name}.", "Wir suchen ${PALETTE[ziel].name}.", PALETTE[b.farbe].farbe)
            }
            return
        }
    }

    private fun maleBallon(g: Graphics2D, r: Double, farbe: Color) {
        val schnur = Path2D.Double()
        schnur.moveTo(0.0, r + 9); schnur.quadTo(12.0, r + 40, 0.0, r + 72)
        g.form(schnur, null, TINTE, 2f)
        g.oval(0, 0, r * 0.85, r, farbe, TINTE, 3f)
        g.form(pfad(-6, r - 1, 6, r - 1, 0, r + 10), farbe, TINTE, 2.4f)
        g.oval(-r * 0.32, -r * 0.42, r * 0.15, r * 0.26, c(0xFFFFFF, 160))
    }

    override fun male(g: Graphics2D) {
        val alt = g.clip
        g.clip(RoundRectangle2D.Double(SX, SY, SB, SH, 52.0, 52.0))
        g.color = c(0xCFEBFF); g.fill(Rectangle2D.Double(SX, SY, SB, SH))
        for ((wx, wy) in listOf(300.0 to 240.0, 880.0 to 190.0, 1340.0 to 330.0))
            g.form(wolkenForm(74.0).createTransformedArea(AffineTransform.getTranslateInstance(wx, wy)), WEISS, null)
        g.oval(420, SY + SH + 190, 900, 270, c(0xA5DC86))
        g.oval(1250, SY + SH + 210, 800, 280, c(0x7CC45C))

        for (b in ballons) {
            val (bx, by) = ort(b)
            val farbe = PALETTE[b.farbe].farbe
            if (b.geplatztSeit >= 0) {
                val t = (w.zeit - b.geplatztSeit) / 380.0
                for (i in 0 until 10) {
                    val a = 2 * kotlin.math.PI * i / 10
                    g.kreis(bx + b.r * (0.5 + 1.3 * t) * cos(a), by + b.r * (0.5 + 1.3 * t) * sin(a), 8 * (1 - t), farbe)
                }
            } else {
                val wackel = if (b.wackelSeit >= 0 && w.zeit - b.wackelSeit < 480) 14 * sin((w.zeit - b.wackelSeit) / 38.0) else 0.0
                g.lokal(bx, by, wackel) { maleBallon(g, b.r, farbe) }
            }
        }
        g.clip = alt

        // Anzeige: gesuchte Farbe und Fortschritt
        g.kasten(SX + 30, SY + 24, 600, 78, 39, WEISS, TINTE, 3f)
        g.text("Fang:", SX + 60, SY + 74, 28, TINTE)
        g.kreis(SX + 178, SY + 63, 25, PALETTE[ziel].farbe, TINTE, 3f)
        g.text(PALETTE[ziel].name, SX + 216, SY + 74, 28, TINTE, true, LINKS, 150)
        for (i in 0 until proRunde)
            g.kreis(SX + 400 + i * 36, SY + 63, 13, if (i < getroffen) PALETTE[ziel].farbe else c(0xE4E0D6), TINTE, 2f)
        g.kasten(SX + 646, SY + 38, 210, 50, 25, WEISS, TINTE, 3f)
        g.text("Runde ${min(runde + 1, runden)} von $runden", SX + 751, SY + 71, 21, TINTE, true, MITTE, 180)
    }

    override fun vorschau(g: Graphics2D) {
        g.lokal(-46, 0, -10.0) { maleBallon(g, 40.0, PALETTE[0].farbe) }
        g.lokal(44, 8, 10.0) { maleBallon(g, 40.0, PALETTE[6].farbe) }
        g.lokal(0, -34) { maleBallon(g, 44.0, PALETTE[2].farbe) }
    }
}

// ---------------------------------------------------------------------------
//  3 · Tierstimmen raten
// ---------------------------------------------------------------------------

class Tierstimmen(w: Spielwiese) : Spiel(w) {
    override val name = "Tierstimmen raten"
    override val stufen = listOf("Leicht", "Schwer")

    var wahl: List<Int> = emptyList()       // die gezeigten Tiere
        private set
    var richtig = 0
        private set
    var runde = 0
        private set
    val runden = 5
    private var letztes = -1
    private var richtigSeit = -1L
    private var weiterUm = -1L
    private val falschSeit = HashMap<Int, Long>()
    private var hinweis = false

    val lautsprecher = Pair(SX + SB / 2, SY + 132)

    override fun start() { runde = 0; letztes = -1; neueRunde(true) }

    override fun hilfe() {
        Klang.tier(richtig)
        w.app.sag("Wer macht so?", "Hör gut zu und tipp auf das richtige Tier.", AKZENT, 750)
    }

    private fun neueRunde(erste: Boolean) {
        val z = w.zufall
        richtig = (0..7).filter { it != letztes }.let { it[z.nextInt(it.size)] }
        letztes = richtig
        val anzahl = if (stufe == 0) 3 else 5
        wahl = ((0..7).filter { it != richtig }.shuffled(z).take(anzahl - 1) + richtig).shuffled(z)
        richtigSeit = -1; weiterUm = -1; falschSeit.clear()
        hinweis = !w.app.sprechen                           // ohne Ton steht der Hinweis gleich da
        Klang.tier(richtig)
        w.app.sag("Wer macht so?", if (erste) "Hör gut zu und tipp auf das richtige Tier." else "Hör gut zu!", AKZENT, 750)
    }

    fun karte(i: Int): Rectangle2D {
        val n = wahl.size
        val b = 250.0; val abstand = 24.0
        val x0 = SX + (SB - (n * b + (n - 1) * abstand)) / 2
        return Rectangle2D.Double(x0 + i * (b + abstand), SY + 362, b, 300.0)
    }

    override fun druck(x: Double, y: Double) {
        if (weiterUm >= 0) return
        if (hypot(x - lautsprecher.first, y - lautsprecher.second) < 92) { Klang.tier(richtig); return }
        val i = wahl.indices.firstOrNull { karte(it).contains(x, y) } ?: return
        val tier = wahl[i]
        if (tier == richtig) {
            richtigSeit = w.zeit
            weiterUm = w.zeit + 1900
            Klang.ding()
            w.app.sag("Richtig!", "Das war ${ARTIKEL[tier]} ${TIERE[tier].name}.", AKZENT, 300)
        } else {
            falschSeit[tier] = w.zeit
            hinweis = true
            w.app.sag("Das ist ${ARTIKEL[tier]} ${TIERE[tier].name}.", "Das gesuchte Tier ${RAETSEL[richtig]}")
        }
    }

    override fun tick(): Boolean {
        if (weiterUm >= 0 && w.zeit >= weiterUm) {
            weiterUm = -1
            runde++
            if (runde >= runden) w.geschafft(0) else neueRunde(false)
            return true
        }
        return richtigSeit >= 0 || falschSeit.values.any { w.zeit - it < 520 }
    }

    override fun male(g: Graphics2D) {
        for (i in 0 until runden) {
            val cx = SX + 60 + i * 44
            g.kreis(cx, SY + 56, 15, if (i < runde) c(0x43A047) else c(0xEDE7DA), if (i == runde) AKZENT else TINTE, if (i == runde) 4f else 2f)
        }
        val (lx, ly) = lautsprecher
        g.kreis(lx, ly + 5, 80, c(0x7A5C2E, 40))
        g.kreis(lx, ly, 80, c(0xFFD23F), TINTE, 4f)
        g.lokal(lx - 4, ly, 0.0, 3.6) { g.leistenBild(6, 0.0, 0.0, TINTE) }
        g.text("Noch mal hören", lx, ly + 122, 24, TINTE, true, MITTE)
        if (hinweis) g.text("Das gesuchte Tier ${RAETSEL[richtig]}", lx, ly + 168, 26, AKZENT, true, MITTE, 1400)

        for ((i, tier) in wahl.withIndex()) {
            val r = karte(i)
            val falsch = falschSeit[tier]
            val schuettel = if (falsch != null && w.zeit - falsch < 520) 10 * sin((w.zeit - falsch) / 34.0) else 0.0
            val getroffen = tier == richtig && richtigSeit >= 0
            val puls = if (getroffen) 1 + 0.06 * abs(sin((w.zeit - richtigSeit) / 160.0)) else 1.0
            g.lokal(r.centerX + schuettel, r.centerY, 0.0, puls) {
                g.kasten(-123, -144, 250, 300, 24, c(0x7A5C2E, 40))
                g.kasten(-125, -150, 250, 300, 24, if (getroffen) c(0xE3F6DC) else c(0xFFF9EE),
                    if (getroffen) c(0x43A047) else TINTE, if (getroffen) 7f else 3f)
                g.tier(tier, 0, -26, 2.6)
                g.text(TIERE[tier].name, 0, 126, 22, TINTE, true, MITTE, 230)
            }
        }
    }

    override fun vorschau(g: Graphics2D) {
        g.kreis(-36, -6, 46, c(0xFFD23F), TINTE, 3f)
        g.lokal(-39, -6, 0.0, 2.2) { g.leistenBild(6, 0.0, 0.0, TINTE) }
        g.tier(4, 48, 22, 1.25)
        g.text("?", 58, -34, 54, AKZENT, true, MITTE)
    }
}

// ---------------------------------------------------------------------------
//  4 · Puzzle aus eigenen Bildern
// ---------------------------------------------------------------------------

class Puzzle(w: Spielwiese) : Spiel(w) {
    override val name = "Puzzle"
    override val stufen = listOf("4 Teile", "9 Teile", "16 Teile")

    class Teil(val spalte: Int, val zeile: Int, var x: Double, var y: Double) { var fest = false }

    var phase = 0                   // 0 Bild aussuchen, 1 puzzeln
        private set
    var auswahl: List<BufferedImage> = emptyList()
        private set
    var teile = ArrayList<Teil>()
        private set
    private var bild: BufferedImage? = null
    private var griff: Teil? = null
    private var gx = 0.0
    private var gy = 0.0

    val brettX = SX + 50
    val brettY = SY + 110
    val n get() = stufe + 2
    val teilB get() = PB / n
    val teilH get() = PH / n

    companion object {
        const val PB = 780.0        // Größe des Puzzlebilds
        const val PH = 489.0

        /** Drei fertige Bilder, damit es auch ohne eigene Bilder etwas zu puzzeln gibt. */
        val szenen: List<BufferedImage> by lazy {
            (0..2).map { nr ->
                val b = BufferedImage(PB.toInt(), PH.toInt(), BufferedImage.TYPE_INT_RGB)
                val g = b.createGraphics()
                schoen(g)
                g.scale(PB / BLATT_B, PH / BLATT_H)
                when (nr) {
                    0 -> {
                        g.welt(1)
                        g.sticker(7, 540, 250, 4.4); g.sticker(4, 320, 480, 3.6); g.sticker(3, 850, 430, 3.8)
                        g.sticker(2, 560, 600, 1.8); g.sticker(2, 680, 630, 1.4); g.tier(5, 1010, 590, 2.0)
                    }
                    1 -> {
                        g.welt(2)
                        g.sticker(10, 480, 190, 2.6); g.sticker(6, 240, 610, 1.9); g.sticker(11, 520, 610, 2.0)
                        g.tier(6, 380, 590, 2.2); g.tier(2, 960, 520, 2.4)
                    }
                    else -> {
                        g.welt(3)
                        g.lokal(560, 340, 28.0, 4.6) { g.sticker(9, 0, 0, 1.0) }
                        g.sticker(6, 330, 500, 2.0); g.sticker(6, 1010, 420, 1.3); g.sticker(14, 700, 600, 1.4)
                    }
                }
                g.dispose()
                b
            }
        }
    }

    override fun start() {
        phase = 0; griff = null
        // eigene Bilder kommen nach und nach dazu, sobald sie geladen sind
        val eintraege = Speicher.bilder().take(5)
        val eigene = arrayOfNulls<BufferedImage>(eintraege.size)
        auswahl = szenen
        for ((i, e) in eintraege.withIndex()) Speicher.lade(e) { voll ->
            if (voll != null) {
                val b = BufferedImage(PB.toInt(), PH.toInt(), BufferedImage.TYPE_INT_RGB)
                val g = b.createGraphics()
                schoen(g)
                g.drawImage(voll, 0, 0, PB.toInt(), PH.toInt(), null)
                g.dispose()
                eigene[i] = b
                if (phase == 0) { auswahl = eigene.filterNotNull() + szenen; w.app.host.neuZeichnen() }
            }
        }
        hilfe()
    }

    override fun hilfe() {
        if (phase == 0) w.app.sag("Puzzle", "Welches Bild möchtest du puzzeln?")
        else w.app.sag("Los geht's!", "Zieh die Teile an ihren Platz.")
    }

    override fun stufeGeaendert() { if (phase == 1 && bild != null) mische() else start() }

    fun wahlFeld(i: Int) = Rectangle2D.Double(SX + 62 + (i % 4) * 368, SY + 150 + (i / 4) * 262, 340.0, 213.0)

    private fun mische() {
        phase = 1; griff = null
        val z = w.zufall
        teile = ArrayList((0 until n * n).map { i ->
            Teil(i % n, i / n,
                SX + 880 + z.nextDouble() * (SB - 880 - 30 - teilB),
                SY + 40 + z.nextDouble() * (SH - 70 - teilH))
        }.shuffled(z))
        hilfe()
    }

    fun zielX(t: Teil) = brettX + t.spalte * teilB
    fun zielY(t: Teil) = brettY + t.zeile * teilH

    override fun druck(x: Double, y: Double) {
        if (phase == 0) {
            val i = auswahl.indices.firstOrNull { wahlFeld(it).contains(x, y) } ?: return
            bild = auswahl[i]
            mische()
            return
        }
        val t = teile.lastOrNull { !it.fest && x >= it.x && x < it.x + teilB && y >= it.y && y < it.y + teilH } ?: return
        teile.remove(t); teile.add(t)                       // nach oben holen
        griff = t; gx = x - t.x; gy = y - t.y
    }

    override fun zieh(x: Double, y: Double) {
        val t = griff ?: return
        t.x = (x - gx).coerceIn(SX + 4, SX + SB - teilB - 4)
        t.y = (y - gy).coerceIn(SY + 4, SY + SH - teilH - 4)
    }

    override fun los() {
        val t = griff ?: return
        griff = null
        if (hypot(t.x - zielX(t), t.y - zielY(t)) < max(44.0, teilB * 0.24)) {
            t.x = zielX(t); t.y = zielY(t); t.fest = true
            teile.remove(t); teile.add(0, t)                // feste Teile liegen unten
            Klang.plop()
            if (teile.all { it.fest }) { Klang.glitzer(); w.geschafft(1000) }
        }
    }

    override fun tick() = griff != null

    private fun maleTeil(g: Graphics2D, t: Teil, b: BufferedImage) {
        val alt = g.clip
        g.clip(Rectangle2D.Double(t.x, t.y, teilB, teilH))
        g.drawImage(b, AffineTransform.getTranslateInstance(t.x - t.spalte * teilB, t.y - t.zeile * teilH), null)
        g.clip = alt
    }

    override fun male(g: Graphics2D) {
        if (phase == 0) {
            g.text("Welches Bild möchtest du puzzeln?", VB / 2, SY + 92, 36, TINTE, true, MITTE)
            for ((i, b) in auswahl.withIndex()) {
                val r = wahlFeld(i)
                g.kasten(r.x + 2, r.y + 6, r.width, r.height, 18, c(0x7A5C2E, 50))
                val alt = g.clip
                g.clip(RoundRectangle2D.Double(r.x, r.y, r.width, r.height, 36.0, 36.0))
                g.drawImage(b, r.x.toInt(), r.y.toInt(), r.width.toInt(), r.height.toInt(), null)
                g.clip = alt
                g.kasten(r.x, r.y, r.width, r.height, 18, null, TINTE, 3.5f)
            }
            return
        }
        val b = bild ?: return
        val fertig = teile.all { it.fest }
        g.kasten(brettX - 10, brettY - 10, PB + 20, PH + 20, 14, c(0xEFE4CF), TINTE, 3f)
        g.color = WEISS; g.fill(Rectangle2D.Double(brettX, brettY, PB, PH))
        if (!fertig) {
            val vorher = g.composite                            // blasses Bild als Hilfe
            g.composite = AlphaComposite.SrcOver.derive(listOf(0.30f, 0.22f, 0.14f)[stufe])
            g.drawImage(b, brettX.toInt(), brettY.toInt(), null)
            g.composite = vorher
            for (i in 1 until n) {
                g.linie(brettX + i * teilB, brettY, brettX + i * teilB, brettY + PH, c(0x2B2540, 70), 2f)
                g.linie(brettX, brettY + i * teilH, brettX + PB, brettY + i * teilH, c(0x2B2540, 70), 2f)
            }
            g.text("Zieh die Teile an ihren Platz.", brettX, brettY - 34, 24, TINTE_HELL)
        }
        for (t in teile) {
            if (t.fest) { maleTeil(g, t, b); continue }
            val gehalten = t === griff
            g.kasten(t.x + (if (gehalten) 8 else 3), t.y + (if (gehalten) 12 else 5), teilB, teilH, 4, c(0x1B1440, if (gehalten) 70 else 45))
            maleTeil(g, t, b)
            g.kasten(t.x, t.y, teilB, teilH, 3, null, WEISS, 5f)
            g.kasten(t.x, t.y, teilB, teilH, 3, null, TINTE, 1.6f)
        }
    }

    override fun vorschau(g: Graphics2D) {
        val farben = listOf(c(0x4FC3F7), c(0xFFD23F), c(0x7CC45C), c(0xFF8FB1))
        for (i in 0 until 4) {
            val x = -62.0 + (i % 2) * 62; val y = -50.0 + (i / 2) * 50
            if (i == 3) g.lokal(x + 31 + 16, y + 25 + 14, 14.0) { g.kasten(-31, -25, 62, 50, 5, farben[i], TINTE, 2.5f) }
            else g.kasten(x, y, 62, 50, 5, farben[i], TINTE, 2.5f)
        }
        g.kreis(-30, -24, 9, c(0xFFF59D))
    }
}
