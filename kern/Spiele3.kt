// Farbenfreunde – dritte Spielgruppe: Unterschiede finden, Farben-Xylophon, Malen nach Zahlen, Labyrinth, Zählen.

import java.awt.Color
import java.awt.Graphics2D
import java.awt.Shape
import java.awt.geom.Arc2D
import java.awt.geom.Ellipse2D
import java.awt.geom.Line2D
import java.awt.geom.Path2D
import java.awt.geom.Rectangle2D
import java.awt.geom.RoundRectangle2D
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

// ---------------------------------------------------------------------------
//  9 · Unterschiede finden
// ---------------------------------------------------------------------------

class Unterschiede(w: Spielwiese) : Spiel(w) {
    override val name = "Unterschiede finden"
    override val stufen = listOf("Leicht", "Schwer")

    /** Ein Ding im Bild: Sticker, Tier oder farbige Form. */
    class Ding(val art: Int, val nr: Int, val farbe: Color)
    /** Ein fester Platz im Bild (in Blattmaßen 1116 x 700). */
    class Platz(val x: Double, val y: Double, val mass: Double, val himmel: Boolean, val form: Boolean = false)

    val plaetze = listOf(
        Platz(190.0, 150.0, 2.0, true), Platz(520.0, 120.0, 1.8, true), Platz(800.0, 230.0, 1.9, true),
        Platz(360.0, 270.0, 1.5, true, true),
        Platz(150.0, 490.0, 2.4, false), Platz(380.0, 580.0, 1.9, false), Platz(590.0, 470.0, 2.5, false),
        Platz(800.0, 590.0, 1.9, false), Platz(990.0, 480.0, 2.3, false), Platz(600.0, 640.0, 1.1, false, true))
    var links: List<Ding?> = emptyList()
        private set
    var rechts: List<Ding?> = emptyList()
        private set
    var unterschiede: List<Int> = emptyList()       // Plätze, an denen sich die Bilder unterscheiden
        private set
    val gefunden = HashSet<Int>()
    private var welt = 1
    private var fehlX = 0.0
    private var fehlY = 0.0
    private var fehlSeit = -1L

    private val mass = 740.0 / BLATT_B
    val linksX = SX + 30
    val rechtsX = SX + 798
    val obenY = SY + 150

    override fun start() {
        val z = w.zufall
        welt = listOf(1, 4, 5, 6)[z.nextInt(4)]
        val himmel = listOf(1, 10, 6, 5, 9, 14).map { Ding(F_STICKER, it, WEISS) }.shuffled(z).toMutableList()
        val boden = (listOf(4, 3, 2, 12, 15, 11, 8, 13).map { Ding(F_STICKER, it, WEISS) } +
            (0..7).map { Ding(F_TIER, it, WEISS) }).shuffled(z).toMutableList()
        val bunt = listOf(0, 2, 6, 7, 8, 1).map { PALETTE[it].farbe }
        links = plaetze.map { p ->
            if (p.form) Ding(F_FORM, listOf(0, 3, 4, 5)[z.nextInt(4)], bunt[z.nextInt(bunt.size)])
            else if (p.himmel) himmel.removeAt(0) else boden.removeAt(0)
        }
        unterschiede = plaetze.indices.shuffled(z).take(if (stufe == 0) 3 else 5)
        rechts = links.mapIndexed { i, d ->
            val p = plaetze[i]
            when {
                i !in unterschiede -> d
                p.form -> Ding(F_FORM, d!!.nr, bunt.filter { it != d.farbe }.let { it[z.nextInt(it.size)] })
                z.nextDouble() < 0.4 -> null                           // fehlt
                p.himmel -> himmel.removeAt(0)                         // etwas anderes
                else -> boden.removeAt(0)
            }
        }
        gefunden.clear(); fehlSeit = -1
        val n = unterschiede.size
        w.app.sag("Unterschiede", "Im rechten Bild sind ${ZAHLWORT[n].lowercase()} Dinge anders. Tipp sie an!")
    }

    override fun hilfe() {
        val offen = unterschiede.filter { it !in gefunden }
        val p = plaetze[offen.firstOrNull() ?: return]
        val wo = (if (p.y < 350) "oben " else "unten ") + (if (p.x < 372) "links" else if (p.x < 744) "in der Mitte" else "rechts")
        w.app.sag("Noch ${offen.size} ${if (offen.size == 1) "Unterschied" else "Unterschiede"}", "Schau mal $wo.")
    }

    /** Mitte eines Platzes im linken Bild (rechts: rechtsX statt linksX). */
    fun ort(i: Int, rechtesBild: Boolean = false) =
        Pair((if (rechtesBild) rechtsX else linksX) + plaetze[i].x * mass, obenY + plaetze[i].y * mass)

    override fun druck(x: Double, y: Double) {
        val anfang = if (x >= rechtsX) rechtsX else linksX
        val bx = (x - anfang) / mass; val by = (y - obenY) / mass
        if (bx < 0 || bx > BLATT_B || by < 0 || by > BLATT_H) return
        val i = plaetze.indices.filter { hypot(bx - plaetze[it].x, by - plaetze[it].y) < 36 * plaetze[it].mass + 34 }
            .minByOrNull { hypot(bx - plaetze[it].x, by - plaetze[it].y) }
        if (i != null && i in unterschiede) {
            if (!gefunden.add(i)) return
            Klang.glitzer()
            val was = when {
                plaetze[i].form -> "Die Farbe ist anders."
                rechts[i] == null -> "Rechts fehlt etwas."
                else -> "Rechts ist etwas anderes."
            }
            w.app.sag("Gefunden!", was)
            if (gefunden.size == unterschiede.size) w.geschafft(1600)
        } else {
            fehlX = x; fehlY = y; fehlSeit = w.zeit
            w.app.sag(if (i != null) "Das ist gleich." else "Hier ist alles gleich.", "Such weiter! Kleks hilft dir, wenn du ihn antippst.")
        }
    }

    override fun tick() = fehlSeit >= 0 && w.zeit - fehlSeit < 700

    private fun maleBild(g: Graphics2D, x: Double, dinge: List<Ding?>) {
        val b = BLATT_B * mass; val h = BLATT_H * mass
        g.kasten(x + 3, obenY + 6, b, h, 20, c(0x7A5C2E, 50))
        val alt = g.clip
        g.clip(RoundRectangle2D.Double(x, obenY, b, h, 40.0, 40.0))
        g.lokal(x, obenY, 0.0, mass) {
            g.welt(welt)
            for ((i, d) in dinge.withIndex()) {
                if (d == null) continue
                val p = plaetze[i]
                g.lokal(p.x, p.y, 0.0, p.mass) { g.figurUnten(d.art, d.nr, d.farbe); g.figurOben(d.art, d.nr, false) }
            }
        }
        g.clip = alt
        g.kasten(x, obenY, b, h, 20, null, TINTE, 3.5f)
        for (i in gefunden) {
            val p = plaetze[i]
            g.kreis(x + p.x * mass, obenY + p.y * mass, (36 * p.mass + 14) * mass, null, WEISS, 9f)
            g.kreis(x + p.x * mass, obenY + p.y * mass, (36 * p.mass + 14) * mass, null, c(0x2E9E4F), 5f)
        }
    }

    override fun male(g: Graphics2D) {
        g.text("Was ist im rechten Bild anders?", SX + 40, SY + 76, 30, TINTE)
        for (i in unterschiede.indices)
            g.kreis(SX + SB - 60 - (unterschiede.size - 1 - i) * 44, SY + 66, 16,
                if (i < gefunden.size) c(0x43A047) else c(0xEDE7DA), TINTE, 2.5f)
        maleBild(g, linksX, links)
        maleBild(g, rechtsX, rechts)
        if (fehlSeit >= 0 && w.zeit - fehlSeit < 700) {
            g.linie(fehlX - 14, fehlY - 14, fehlX + 14, fehlY + 14, c(0xE53935), 6f)
            g.linie(fehlX + 14, fehlY - 14, fehlX - 14, fehlY + 14, c(0xE53935), 6f)
        }
    }

    override fun vorschau(g: Graphics2D) {
        for ((x, mitHerz) in listOf(-78.0 to true, 6.0 to false)) {
            g.kasten(x, -52, 74, 96, 10, c(0xCFEBFF), TINTE, 2.5f)
            g.form(stern(x + 22, -26.0, 13.0, 5.6), c(0xFFC107), TINTE, 1.6f)
            g.kasten(x + 12, 10, 26, 22, 3, c(0xFF8A65), TINTE, 1.8f)
            if (mitHerz) g.form(herz(x + 54, 22.0, 10.0), c(0xE53935), TINTE, 1.6f)
            else g.kreis(x + 54, 22, 15, null, c(0x2E9E4F), 3.5f)
        }
    }
}

// ---------------------------------------------------------------------------
//  10 · Farben-Xylophon
// ---------------------------------------------------------------------------

class Xylophon(w: Spielwiese) : Spiel(w) {
    override val name = "Farben-Xylophon"
    override val stufen = listOf("Leicht", "Schwer")

    private val hz = listOf(261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25)
    private val tonNamen = listOf("C", "D", "E", "F", "G", "A", "H", "C")
    private val farben = (0..7).map { PALETTE[it].farbe }
    // kurze Stücke aus alten Kinderliedern: „Alle meine Entchen“ und „Bruder Jakob“
    private val leicht = listOf(listOf(0, 1, 2), listOf(0, 1, 2, 3), listOf(0, 1, 2, 3, 4, 4))
    private val schwer = listOf(listOf(0, 1, 2, 0), listOf(2, 3, 4, 2, 3, 4), listOf(4, 5, 4, 3, 2, 0))

    var phase = 0                   // 0 frei spielen, 1 Kleks spielt vor, 2 nachspielen
        private set
    var runde = 0
        private set
    var pos = 0                     // Platz in der Melodie
        private set
    private var naechsterTonUm = -1L
    private var vorspielUm = -1L
    private val leuchtet = LongArray(8) { -10_000L }

    val melodie get() = (if (stufe == 0) leicht else schwer)[min(runde, 2)]

    override fun start() {
        phase = 0; runde = 0; pos = 0; vorspielUm = -1; naechsterTonUm = -1
        w.app.sag("Xylophon", "Tipp auf die Klangstäbe. Oder drück auf Vorspielen.")
    }

    override fun hilfe() { if (phase == 0) start() else vorspielen() }

    fun vorspielen() {
        phase = 1; pos = 0; vorspielUm = -1
        naechsterTonUm = w.zeit + if (w.app.sprechen) 2400 else 700
        w.app.sag("Hör gut zu!", "Danach spielst du es nach.")
    }

    private fun schlage(i: Int) { Klang.note(hz[i]); leuchtet[i] = w.zeit }

    fun stab(i: Int): Rectangle2D {
        val h = 440.0 - i * 26
        return Rectangle2D.Double(SX + 208 + i * 146, SY + 300 - h / 2, 118.0, h)
    }

    override fun druck(x: Double, y: Double) {
        if (phase == 1) return
        val i = (0..7).firstOrNull { stab(it).contains(x, y) } ?: return
        schlage(i)
        if (phase != 2 || vorspielUm >= 0) return
        if (i == melodie[pos]) {
            pos++
            if (pos == melodie.size) {
                runde++
                if (runde >= 3) { phase = 0; w.geschafft(1000) }
                else { w.app.sag("Super!", "Gleich kommt das nächste Stück."); vorspielUm = w.zeit + 2200 }
            }
        } else {
            pos = 0
            w.app.sag("Fast!", "Hör noch mal gut zu.")
            vorspielUm = w.zeit + 2000
        }
    }

    override fun tick(): Boolean {
        if (vorspielUm >= 0 && w.zeit >= vorspielUm) vorspielen()
        if (phase == 1 && w.zeit >= naechsterTonUm) {
            if (pos < melodie.size) { schlage(melodie[pos]); pos++; naechsterTonUm = w.zeit + 560 }
            else { phase = 2; pos = 0; w.app.sag("Jetzt du!", "Spiel die Töne nach.") }
        }
        return phase == 1 || vorspielUm >= 0 || leuchtet.any { w.zeit - it < 420 }
    }

    override fun male(g: Graphics2D) {
        for (i in 0 until 3)
            g.kreis(SX + 60 + i * 44, SY + 56, 15, if (i < runde) c(0x43A047) else c(0xEDE7DA), if (i == runde && phase != 0) AKZENT else TINTE, if (i == runde && phase != 0) 4f else 2f)
        // Holzleisten, auf denen die Stäbe liegen
        g.form(pfad(SX + 170, SY + 150, SX + 1410, SY + 196, SX + 1410, SY + 222, SX + 170, SY + 180), c(0xD9A15E), TINTE, 3f)
        g.form(pfad(SX + 170, SY + 420, SX + 1410, SY + 378, SX + 1410, SY + 404, SX + 170, SY + 450), c(0xD9A15E), TINTE, 3f)
        for (i in 0..7) {
            val r = stab(i)
            val t = (w.zeit - leuchtet[i]) / 420.0
            val an = t in 0.0..1.0
            val puls = if (an) 1 + 0.06 * sin(t * kotlin.math.PI) else 1.0
            g.lokal(r.centerX, r.centerY, 0.0, puls) {
                g.kasten(-r.width / 2 + 4, -r.height / 2 + 8, r.width, r.height, 22, c(0x1B1440, 50))
                g.kasten(-r.width / 2, -r.height / 2, r.width, r.height, 22, farben[i], TINTE, 4f)
                g.kasten(-r.width / 2 + 14, -r.height / 2 + 14, 16, r.height - 28, 8, c(0xFFFFFF, 70))
                if (an) g.kasten(-r.width / 2, -r.height / 2, r.width, r.height, 22, c(0xFFFFFF, (150 * (1 - t)).toInt()))
                g.kreis(0, -r.height / 2 + 36, 9, c(0xECEFF1), TINTE, 2.5f)
                g.kreis(0, r.height / 2 - 78, 9, c(0xECEFF1), TINTE, 2.5f)
                g.text(tonNamen[i], 0, r.height / 2 - 24, 30, if (i in listOf(2, 3)) TINTE else WEISS, true, MITTE)
            }
        }
        // leichte Stufe: die Farben des Stücks als Merkhilfe
        if (phase != 0 && stufe == 0) {
            val m = melodie
            val x0 = SX + SB / 2 - (m.size - 1) * 27.0
            for ((k, ton) in m.withIndex()) {
                val gespielt = phase == 2 && k < pos
                g.kreis(x0 + k * 54, SY + 78, if (gespielt) 20 else 16, farben[ton], TINTE, if (gespielt) 4f else 2f)
            }
        }
        if (!w.belegt) {
            val name = when (phase) { 0 -> "Vorspielen"; 1 -> "Kleks spielt …"; else -> "Noch mal hören" }
            val bx = SX + SB / 2 - 180; val by = SY + 580
            g.kasten(bx, by + 5, 360, 80, 40, c(0x1B1440, 40))
            g.kasten(bx, by, 360, 80, 40, if (phase == 1) c(0xEDE7DA) else c(0xFFD23F), TINTE, 3f)
            g.text(name, bx + 180, by + 50, 26, TINTE, true, MITTE)
            w.app.knopf(RoundRectangle2D.Double(bx, by, 360.0, 80.0, 80.0, 80.0)) { if (phase != 1) vorspielen() }
        }
    }

    override fun vorschau(g: Graphics2D) {
        for (i in 0 until 5) {
            val h = 120.0 - i * 13
            g.kasten(-84.0 + i * 35, -h / 2, 28, h, 8, farben[i + (if (i > 2) 2 else 0)], TINTE, 2.5f)
        }
        g.linie(40, 62, 78, 30, c(0x8D6E63), 5f)
        g.kreis(80, 28, 10, c(0xFFD23F), TINTE, 2.5f)
    }
}

// ---------------------------------------------------------------------------
//  11 · Malen nach Zahlen
// ---------------------------------------------------------------------------

/** Ein Feld des Zahlenbilds (im Bildmaß 800 x 500) mit seiner Zahl und dem Platz für die Ziffer. */
class Feld(val form: Shape, val nummer: Int, val zx: Double, val zy: Double) {
    var gefuellt = false
    var falschSeit = -10_000L
}

class Vorlage(val name: String, val farben: List<Pair<String, Color>>, val felder: () -> List<Feld>,
              val deko: (Graphics2D) -> Unit = {})

private fun re(x: Number, y: Number, b: Number, h: Number) = Rectangle2D.Double(x.toDouble(), y.toDouble(), b.toDouble(), h.toDouble())
private fun el(x: Number, y: Number, b: Number, h: Number) = Ellipse2D.Double(x.toDouble(), y.toDouble(), b.toDouble(), h.toDouble())

val ZAHLEN_LEICHT = listOf(
    Vorlage("ein Haus", listOf("Hellblau" to c(0x81D4FA), "Gelb" to c(0xFDD835), "Grün" to c(0x66BB6A), "Rot" to c(0xE53935)), {
        listOf(
            Feld(re(0, 0, 800, 330), 1, 120.0, 240.0), Feld(re(0, 330, 800, 170), 3, 120.0, 440.0),
            Feld(el(620, 36, 124, 124), 2, 682.0, 98.0), Feld(el(560, 300, 190, 124), 3, 655.0, 364.0),
            Feld(re(270, 220, 260, 200), 2, 400.0, 262.0), Feld(pfad(240, 220, 400, 90, 560, 220), 4, 400.0, 176.0),
            Feld(re(370, 300, 60, 120), 4, 400.0, 366.0),
            Feld(re(296, 246, 56, 56), 1, 324.0, 276.0), Feld(re(448, 246, 56, 56), 1, 476.0, 276.0))
    }),
    Vorlage("ein Fisch", listOf("Blau" to c(0x64B5F6), "Orange" to c(0xFB8C00), "Gelb" to c(0xFDD835), "Grün" to c(0x43A047)), {
        listOf(
            Feld(re(0, 0, 800, 500), 1, 110.0, 90.0), Feld(el(-120, 410, 1040, 220), 3, 400.0, 466.0),
            Feld(el(70, 230, 60, 230), 4, 100.0, 340.0), Feld(el(680, 260, 60, 200), 4, 710.0, 350.0),
            Feld(pfad(330, 172, 420, 80, 480, 176), 3, 412.0, 138.0), Feld(pfad(520, 250, 660, 150, 660, 350), 3, 612.0, 250.0),
            Feld(el(230, 150, 320, 200), 2, 420.0, 262.0))
    }, { g ->
        g.kreis(292, 216, 24, WEISS, TINTE, 3f); g.kreis(286, 218, 9, TINTE)
        g.color = TINTE; g.stroke = strich(3f)
        g.draw(Arc2D.Double(236.0, 250.0, 40.0, 30.0, 200.0, 120.0, Arc2D.OPEN))
        for ((x, y, r) in listOf(Triple(150, 160, 16), Triple(184, 104, 11), Triple(630, 96, 14))) g.kreis(x, y, r, null, WEISS, 4f)
    }),
)
val ZAHLEN_SCHWER = listOf(
    Vorlage("eine Rakete", listOf("Dunkelblau" to c(0x283593), "Grau" to c(0xB0BEC5), "Rot" to c(0xE53935),
        "Gelb" to c(0xFDD835), "Hellblau" to c(0x81D4FA), "Orange" to c(0xFB8C00)), {
        listOf(
            Feld(re(0, 0, 800, 500), 1, 90.0, 430.0), Feld(el(556, 50, 190, 190), 6, 652.0, 146.0),
            Feld(stern(140.0, 112.0, 50.0, 22.0), 4, 140.0, 114.0), Feld(stern(640.0, 392.0, 48.0, 21.0), 4, 640.0, 394.0),
            Feld(stern(160.0, 300.0, 44.0, 19.0), 4, 160.0, 302.0),
            Feld(pfad(304, 270, 200, 416, 304, 380), 3, 270.0, 366.0), Feld(pfad(436, 270, 540, 416, 436, 380), 3, 470.0, 366.0),
            Feld(pfad(326, 366, 370, 474, 414, 366), 4, 370.0, 400.0),
            Feld(RoundRectangle2D.Double(300.0, 130.0, 140.0, 240.0, 30.0, 30.0), 2, 370.0, 300.0),
            Feld(pfad(300, 142, 370, 28, 440, 142), 3, 370.0, 106.0), Feld(el(334, 168, 72, 72), 5, 370.0, 204.0))
    }),
    Vorlage("ein Schmetterling", listOf("Hellblau" to c(0x81D4FA), "Lila" to c(0x8E44AD), "Rosa" to c(0xF48FB1),
        "Gelb" to c(0xFDD835), "Grün" to c(0x66BB6A), "Rot" to c(0xE53935)), {
        val blume = (0 until 5).map {
            val a = 2 * kotlin.math.PI * it / 5 - kotlin.math.PI / 2
            Feld(el(698 + 44 * cos(a) - 34, 248 + 44 * sin(a) - 34, 68, 68), 6, 698 + 50 * cos(a), 248 + 50 * sin(a))
        }
        listOf(
            Feld(re(0, 0, 800, 400), 1, 90.0, 80.0), Feld(re(0, 400, 800, 100), 5, 90.0, 456.0),
            Feld(el(215, 80, 180, 180), 2, 305.0, 116.0), Feld(el(405, 80, 180, 180), 2, 495.0, 116.0),
            Feld(el(245, 240, 140, 140), 3, 312.0, 312.0), Feld(el(415, 240, 140, 140), 3, 488.0, 312.0),
            Feld(el(276, 140, 70, 70), 4, 311.0, 175.0), Feld(el(454, 140, 70, 70), 4, 489.0, 175.0)) +
            blume + Feld(el(672, 222, 52, 52), 4, 698.0, 248.0)
    }, { g ->
        g.linie(698, 318, 698, 430, c(0x2E7D32), 9f)
        g.linie(392, 112, 366, 60, TINTE, 4f); g.linie(408, 112, 434, 60, TINTE, 4f)
        g.oval(400, 236, 16, 136, TINTE)
    }),
)

class Zahlenbild(w: Spielwiese) : Spiel(w) {
    override val name = "Malen nach Zahlen"
    override val stufen = listOf("Leicht", "Schwer")

    var vorlage: Vorlage = ZAHLEN_LEICHT[0]
        private set
    var felder: List<Feld> = emptyList()
        private set
    var gewaehlt = 0                // Platz der gewählten Farbe (Zahl - 1)
        private set

    private val mass = 1.28
    val bildX = SX + 500
    val bildY = SY + 30

    override fun start() {
        val liste = if (stufe == 0) ZAHLEN_LEICHT else ZAHLEN_SCHWER
        vorlage = liste.filter { it !== vorlage }.let { if (it.isEmpty()) liste[0] else it[w.zufall.nextInt(it.size)] }
        felder = vorlage.felder()
        gewaehlt = 0
        hilfe()
    }

    override fun hilfe() = w.app.sag("Malen nach Zahlen", "Such dir links eine Zahl aus und tipp auf ihre Felder.")

    /** Wo der Farbknopf einer Zahl liegt. */
    fun farbKnopf(i: Int) = Pair(SX + 150 + (i % 2) * 200, SY + 190 + (i / 2) * 160)

    /** Ein Punkt im Bildmaß als Punkt der Oberfläche. */
    fun ort(x: Double, y: Double) = Pair(bildX + x * mass, bildY + y * mass)

    override fun druck(x: Double, y: Double) {
        for (i in vorlage.farben.indices) {
            val (fx, fy) = farbKnopf(i)
            if (hypot(x - fx, y - fy) < 68) {
                gewaehlt = i
                w.app.sag("Die ${i + 1} ist ${vorlage.farben[i].first}.", "Tipp auf alle Felder mit der ${i + 1}.", vorlage.farben[i].second)
                return
            }
        }
        val bx = (x - bildX) / mass; val by = (y - bildY) / mass
        val f = felder.lastOrNull { it.form.contains(bx, by) } ?: return
        if (f.gefuellt) return
        if (f.nummer == gewaehlt + 1) {
            f.gefuellt = true
            Klang.plop()
            if (felder.all { it.gefuellt }) {
                Klang.glitzer()
                w.app.sag("Fertig!", "Das ist ${vorlage.name}.")
                w.geschafft(1700)
            }
        } else {
            f.falschSeit = w.zeit
            w.app.sag("Hier steht die ${f.nummer}.", "Die ${f.nummer} ist ${vorlage.farben[f.nummer - 1].first}. Tipp links auf die ${f.nummer}.")
        }
    }

    override fun tick() = felder.any { w.zeit - it.falschSeit < 520 }

    private fun hell(f: Color) = (f.red * 299 + f.green * 587 + f.blue * 114) / 1000 > 150

    override fun male(g: Graphics2D) {
        g.text("Welche Zahl?", SX + 250, SY + 84, 30, TINTE, true, MITTE)
        for ((i, f) in vorlage.farben.withIndex()) {
            val (fx, fy) = farbKnopf(i)
            val fertig = felder.none { it.nummer == i + 1 && !it.gefuellt }
            if (i == gewaehlt) g.kreis(fx, fy, 72, WEISS, AKZENT, 6f)
            g.kreis(fx, fy + 4, 58, c(0x1B1440, 40))
            g.kreis(fx, fy, 58, f.second, TINTE, 3.5f)
            g.text((i + 1).toString(), fx, fy + 18, 52, if (hell(f.second)) TINTE else WEISS, true, MITTE)
            if (fertig) {                                           // alle Felder dieser Zahl sind bunt
                g.kreis(fx + 44, fy - 44, 19, c(0x43A047), WEISS, 3f)
                g.form(pfad(fx + 35, fy - 44, fx + 42, fy - 36, fx + 54, fy - 52, zu = false), null, WEISS, 4.5f)
            }
        }
        val b = 800 * mass; val h = 500 * mass
        g.kasten(bildX + 3, bildY + 6, b, h, 22, c(0x7A5C2E, 50))
        val alt = g.clip
        g.clip(RoundRectangle2D.Double(bildX, bildY, b, h, 44.0, 44.0))
        g.lokal(bildX, bildY, 0.0, mass) {
            for (f in felder) {
                val falsch = w.zeit - f.falschSeit < 520
                g.form(f.form, if (f.gefuellt) vorlage.farben[f.nummer - 1].second else if (falsch) c(0xFFD6D6) else WEISS, TINTE, 3f)
            }
            for (f in felder) if (!f.gefuellt) {
                g.kreis(f.zx, f.zy - 9, 17, c(0xFFFFFF, 215))
                g.text(f.nummer.toString(), f.zx, f.zy, 26, c(0x55506B), true, MITTE)
            }
            vorlage.deko(g)
        }
        g.clip = alt
        g.kasten(bildX, bildY, b, h, 22, null, TINTE, 4f)
    }

    override fun vorschau(g: Graphics2D) {
        g.kasten(-80, -56, 160, 112, 10, WEISS, TINTE, 2.5f)
        g.form(pfad(-80, 14, 80, 14, 80, 56, -80, 56), c(0x66BB6A), TINTE, 2.5f)
        g.kasten(-34, -16, 52, 44, 2, WEISS, TINTE, 2.5f)
        g.form(pfad(-42, -16, -8, -46, 26, -16), c(0xE53935), TINTE, 2.5f)
        g.kreis(52, -30, 15, c(0xFDD835), TINTE, 2.5f)
        g.text("2", -8, 14, 22, c(0x55506B), true, MITTE)
        g.text("1", -56, -24, 20, c(0x55506B), true, MITTE)
    }
}

// ---------------------------------------------------------------------------
//  12 · Labyrinth
// ---------------------------------------------------------------------------

class Labyrinth(w: Spielwiese) : Spiel(w) {
    override val name = "Labyrinth"
    override val stufen = listOf("Leicht", "Schwer")

    var breit = 6
        private set
    var hoch = 4
        private set
    // wandRechts[x][y]: Wand zwischen (x, y) und (x + 1, y); wandUnten[x][y]: zwischen (x, y) und (x, y + 1)
    private var wandRechts = Array(1) { BooleanArray(1) }
    private var wandUnten = Array(1) { BooleanArray(1) }
    var hx = 0                      // wo der Hase gerade ist
        private set
    var hy = 0
        private set
    private val weg = ArrayList<Pair<Int, Int>>()
    private var sterne: List<Pair<Int, Int>> = emptyList()
    private var sterneBis = -1L
    private var angekommen = false

    override fun start() {
        breit = if (stufe == 0) 6 else 10
        hoch = if (stufe == 0) 4 else 6
        wandRechts = Array(breit) { BooleanArray(hoch) { true } }
        wandUnten = Array(breit) { BooleanArray(hoch) { true } }
        // Gänge graben: immer zu einem noch unbesuchten Nachbarn, sonst einen Schritt zurück
        val besucht = Array(breit) { BooleanArray(hoch) }
        val stapel = ArrayList<Pair<Int, Int>>()
        stapel.add(0 to 0); besucht[0][0] = true
        while (stapel.isNotEmpty()) {
            val (x, y) = stapel.last()
            val frei = listOf(1 to 0, -1 to 0, 0 to 1, 0 to -1).filter { (dx, dy) ->
                x + dx in 0 until breit && y + dy in 0 until hoch && !besucht[x + dx][y + dy]
            }
            if (frei.isEmpty()) { stapel.removeAt(stapel.size - 1); continue }
            val (dx, dy) = frei[w.zufall.nextInt(frei.size)]
            when {
                dx == 1 -> wandRechts[x][y] = false
                dx == -1 -> wandRechts[x - 1][y] = false
                dy == 1 -> wandUnten[x][y] = false
                else -> wandUnten[x][y - 1] = false
            }
            besucht[x + dx][y + dy] = true
            stapel.add(Pair(x + dx, y + dy))
        }
        hx = 0; hy = 0; angekommen = false; sterneBis = -1
        weg.clear(); weg.add(0 to 0)
        w.app.sag("Labyrinth", "Führ den Hasen zur Karotte. " + if (Plattform.finger) "Zieh ihn mit dem Finger." else "Zieh ihn mit gedrückter Maus.")
    }

    /** Kann man von (x, y) einen Schritt in Richtung (dx, dy) gehen? */
    fun offen(x: Int, y: Int, dx: Int, dy: Int): Boolean {
        if (x + dx !in 0 until breit || y + dy !in 0 until hoch) return false
        return when {
            dx == 1 -> !wandRechts[x][y]
            dx == -1 -> !wandRechts[x - 1][y]
            dy == 1 -> !wandUnten[x][y]
            else -> !wandUnten[x][y - 1]
        }
    }

    /** Kürzester Weg vom Hasen zur Karotte (ohne das Startfeld). */
    fun loesung(): List<Pair<Int, Int>> {
        val woher = HashMap<Pair<Int, Int>, Pair<Int, Int>>()
        val offenListe = ArrayDeque<Pair<Int, Int>>()
        val start = Pair(hx, hy); val ziel = Pair(breit - 1, hoch - 1)
        offenListe.add(start); woher[start] = start
        while (offenListe.isNotEmpty()) {
            val p = offenListe.removeFirst()
            if (p == ziel) break
            for ((dx, dy) in listOf(1 to 0, -1 to 0, 0 to 1, 0 to -1)) {
                val q = Pair(p.first + dx, p.second + dy)
                if (offen(p.first, p.second, dx, dy) && q !in woher) { woher[q] = p; offenListe.add(q) }
            }
        }
        val pfad = ArrayList<Pair<Int, Int>>()
        var p = ziel
        while (p != start) { pfad.add(0, p); p = woher[p] ?: return emptyList() }
        return pfad
    }

    override fun hilfe() {
        sterne = loesung().take(4)
        sterneBis = w.zeit + 3000
        w.app.sag("Hier entlang!", "Folg den Sternen.")
    }

    val zelle get() = min(1380.0 / breit, 600.0 / hoch)
    private val links get() = SX + (SB - breit * zelle) / 2
    private val oben get() = SY + 50 + (600 - hoch * zelle) / 2
    fun mitte(x: Int, y: Int) = Pair(links + (x + 0.5) * zelle, oben + (y + 0.5) * zelle)

    private fun gehe(x: Double, y: Double) {
        if (angekommen) return
        val zx = ((x - links) / zelle).toInt(); val zy = ((y - oben) / zelle).toInt()
        if (x < links || y < oben || zx >= breit || zy >= hoch) return
        repeat(40) {
            if (hx == zx && hy == zy) return
            val dx = vorzeichen(zx - hx); val dy = vorzeichen(zy - hy)
            val zuerstQuer = abs(zx - hx) >= abs(zy - hy)
            val schritt = listOf(if (zuerstQuer) dx to 0 else 0 to dy, if (zuerstQuer) 0 to dy else dx to 0)
                .firstOrNull { (sx, sy) -> (sx != 0 || sy != 0) && offen(hx, hy, sx, sy) } ?: return
            hx += schritt.first; hy += schritt.second
            val neu = Pair(hx, hy)
            if (weg.size >= 2 && weg[weg.size - 2] == neu) weg.removeAt(weg.size - 1) else weg.add(neu)   // zurückgehen löscht die Spur
            if (hx == breit - 1 && hy == hoch - 1) {
                angekommen = true
                Klang.tier(5)
                w.app.sag("Mmh, lecker!", "Der Hase hat die Karotte gefunden.", AKZENT, 650)
                w.geschafft(1600)
                return
            }
        }
    }

    override fun druck(x: Double, y: Double) = gehe(x, y)
    override fun zieh(x: Double, y: Double) = gehe(x, y)
    override fun tick() = sterneBis >= 0 && w.zeit < sterneBis + 100

    private fun maleKarotte(g: Graphics2D) {
        g.linie(0, -16, -9, -30, c(0x43A047), 5f); g.linie(0, -16, 0, -33, c(0x43A047), 5f); g.linie(0, -16, 9, -30, c(0x43A047), 5f)
        val k = Path2D.Double()
        k.moveTo(-13.0, -14.0); k.quadTo(0.0, -22.0, 13.0, -14.0); k.lineTo(2.0, 26.0); k.quadTo(0.0, 30.0, -2.0, 26.0); k.closePath()
        g.form(k, c(0xFB8C00), TINTE, 2.4f)
        g.linie(-5, -4, 3, -2, c(0xC56200), 2f); g.linie(-2, 8, 4, 10, c(0xC56200), 2f)
    }

    override fun male(g: Graphics2D) {
        val z = zelle
        g.kasten(links - 18, oben - 18, breit * z + 36, hoch * z + 36, 26, c(0xE3F3D6))
        // Spur des Hasen
        if (weg.size > 1) {
            val spur = Path2D.Double()
            for ((i, p) in weg.withIndex()) { val (mx, my) = mitte(p.first, p.second); if (i == 0) spur.moveTo(mx, my) else spur.lineTo(mx, my) }
            g.form(spur, null, c(0xFFD23F), (z * 0.2).toFloat())
        }
        // Hecken
        g.color = c(0x2E7D32); g.stroke = strich((z * 0.12).toFloat())
        g.draw(RoundRectangle2D.Double(links, oben, breit * z, hoch * z, 10.0, 10.0))
        for (x in 0 until breit) for (y in 0 until hoch) {
            if (x < breit - 1 && wandRechts[x][y]) g.draw(Line2D.Double(links + (x + 1) * z, oben + y * z, links + (x + 1) * z, oben + (y + 1) * z))
            if (y < hoch - 1 && wandUnten[x][y]) g.draw(Line2D.Double(links + x * z, oben + (y + 1) * z, links + (x + 1) * z, oben + (y + 1) * z))
        }
        if (sterneBis >= 0 && w.zeit < sterneBis) for (p in sterne) {
            val (mx, my) = mitte(p.first, p.second)
            g.form(stern(mx, my, z * 0.2, z * 0.09), c(0xFFC107), TINTE, 2.5f)
        }
        val (kx, ky) = mitte(breit - 1, hoch - 1)
        if (!angekommen) g.lokal(kx, ky, 20.0, z / 88) { maleKarotte(g) }
        val (mx, my) = mitte(hx, hy)
        g.tier(5, mx, my, z / 96)
    }

    override fun vorschau(g: Graphics2D) {
        g.kasten(-84, -58, 168, 116, 10, c(0xE3F3D6), c(0x2E7D32), 5f)
        g.color = c(0x2E7D32); g.stroke = strich(5f)
        for ((a, b) in listOf(Pair(-28 to -58, -28 to 0), Pair(28 to 58, 28 to 0), Pair(-28 to 0, 0 to 0), Pair(28 to -58, 28 to -22), Pair(-84 to 22, -50 to 22)))
            g.draw(Line2D.Double(a.first.toDouble(), a.second.toDouble(), b.first.toDouble(), b.second.toDouble()))
        g.tier(5, -56, -28, 0.55)
        g.lokal(58, 30, 20.0, 0.7) { maleKarotte(g) }
    }
}

// ---------------------------------------------------------------------------
//  13 · Zählen
// ---------------------------------------------------------------------------

class Zaehlen(w: Spielwiese) : Spiel(w) {
    override val name = "Zählen"
    override val stufen = listOf("Leicht", "Schwer")

    class Tier(val nr: Int, val x: Double, val y: Double) { var zahl = 0; var wackelSeit = -10_000L }

    var tiere: List<Tier> = emptyList()
        private set
    var art = 0                     // welche Tiere gezählt werden
        private set
    var anzahl = 0
        private set
    var antworten: List<Int> = emptyList()
        private set
    var runde = 0
        private set
    val runden = 5
    private var gezaehlt = 0
    private var weiterUm = -1L
    private val falschSeit = HashMap<Int, Long>()

    override fun start() { runde = 0; art = -1; neueRunde() }

    override fun hilfe() = w.app.sag("Wie viele ${TIER_MEHRZAHL[art]}?", "Tipp jedes Tier einmal an, dann zähle ich mit.")

    private fun neueRunde() {
        val z = w.zufall
        art = (0..7).filter { it != art }.let { it[z.nextInt(it.size)] }
        anzahl = if (stufe == 0) 1 + z.nextInt(5) else 3 + z.nextInt(7)
        val andere = if (stufe == 0) 0 else 2 + z.nextInt(3)
        val fremde = (0..7).filter { it != art }.shuffled(z).take(2)
        val orte = ArrayList<Pair<Double, Double>>()
        var versuche = 0
        while (orte.size < anzahl + andere && versuche++ < 4000) {
            val x = SX + 110 + z.nextDouble() * (SB - 220); val y = SY + 300 + z.nextDouble() * 185
            if (orte.none { hypot(it.first - x, it.second - y) < 132 }) orte.add(Pair(x, y))
        }
        anzahl = min(anzahl, orte.size)
        tiere = orte.mapIndexed { i, o -> Tier(if (i < anzahl) art else fremde[i % 2], o.first, o.second) }.sortedBy { it.y }
        val wahl = hashSetOf(anzahl)
        val nachbarn = listOf(anzahl - 2, anzahl - 1, anzahl + 1, anzahl + 2).filter { it >= 1 }.shuffled(z)
        for (n in nachbarn) if (wahl.size < (if (stufe == 0) 3 else 4)) wahl.add(n)
        antworten = wahl.sorted()
        gezaehlt = 0; weiterUm = -1; falschSeit.clear()
        hilfe()
    }

    fun antwortFeld(i: Int): Rectangle2D {
        val n = antworten.size
        val x0 = SX + (SB - (n * 130 + (n - 1) * 30)) / 2
        return Rectangle2D.Double(x0 + i * 160, SY + SH - 148, 130.0, 112.0)
    }

    override fun druck(x: Double, y: Double) {
        if (weiterUm >= 0) return
        val a = antworten.indices.firstOrNull { antwortFeld(it).contains(x, y) }
        if (a != null) {
            if (antworten[a] == anzahl) {
                for (t in tiere) if (t.nr == art && t.zahl == 0) t.zahl = ++gezaehlt      // die übrigen mitzählen
                weiterUm = w.zeit + 2500
                Klang.ding()
                w.app.sag("Richtig!", if (anzahl == 1) "Es ist ${TIER_EINS[art]}." else "Es sind ${ZAHLWORT[anzahl].lowercase()} ${TIER_MEHRZAHL[art]}.", AKZENT, 300)
            } else {
                falschSeit[a] = w.zeit
                w.app.sag("Nicht ganz.", "Zähl noch mal. Tipp jedes Tier einmal an.")
            }
            return
        }
        val t = tiere.filter { hypot(x - it.x, y - it.y) < 72 }.minByOrNull { hypot(x - it.x, y - it.y) } ?: return
        if (t.nr == art) {
            if (t.zahl != 0) return
            t.zahl = ++gezaehlt
            Klang.plop()
            w.app.sag(ZAHLWORT[gezaehlt], if (gezaehlt == anzahl) "Mehr finde ich nicht. Wie viele sind es?" else "Weiter!")
        } else {
            t.wackelSeit = w.zeit
            w.app.sag("Das ist ${TIER_EINS[t.nr]}.", "Wir zählen nur die ${TIER_MEHRZAHL[art]}.")
        }
    }

    override fun tick(): Boolean {
        if (weiterUm >= 0 && w.zeit >= weiterUm) {
            weiterUm = -1
            runde++
            if (runde >= runden) w.geschafft(0) else neueRunde()
            return true
        }
        return weiterUm >= 0 || tiere.any { w.zeit - it.wackelSeit < 520 } || falschSeit.values.any { w.zeit - it < 520 }
    }

    override fun male(g: Graphics2D) {
        val alt = g.clip
        g.clip(RoundRectangle2D.Double(SX, SY, SB, SH, 52.0, 52.0))
        g.wiesenGrund()
        g.oval(SX + SB / 2, SY + 222 + 700, 1500, 700, c(0x8FD16F))       // eine weite, flache Wiese, auf der alle Tiere stehen
        for (t in tiere) {
            val wackel = if (w.zeit - t.wackelSeit < 520) 10 * sin((w.zeit - t.wackelSeit) / 36.0) else 0.0
            g.oval(t.x, t.y + 54, 44, 8, c(0x1B1440, 30))
            g.lokal(t.x, t.y, wackel) { g.tier(t.nr, 0, 0, 1.5) }
            if (t.zahl > 0) {
                g.kreis(t.x + 44, t.y - 44, 22, AKZENT, WEISS, 3.5f)
                g.text(t.zahl.toString(), t.x + 44, t.y - 36, 24, WEISS, true, MITTE)
            }
        }
        g.clip = alt

        g.kasten(SX + 30, SY + 24, 560, 86, 43, WEISS, TINTE, 3f)
        g.text("Wie viele", SX + 60, SY + 78, 28, TINTE)
        g.kreis(SX + 236, SY + 67, 36, c(0xFFF3C4), TINTE, 2.5f)
        g.tier(art, SX + 236, SY + 67, 0.82)
        g.text(TIER_MEHRZAHL[art] + "?", SX + 284, SY + 78, 28, TINTE, true, LINKS, 280)
        for (i in 0 until runden)
            g.kreis(SX + 630 + i * 38, SY + 67, 14, if (i < runde) c(0x43A047) else WEISS, TINTE, 2.5f)

        for ((i, a) in antworten.withIndex()) {
            val r = antwortFeld(i)
            val falsch = falschSeit[i]
            val dx = if (falsch != null && w.zeit - falsch < 520) 9 * sin((w.zeit - falsch) / 34.0) else 0.0
            val richtig = weiterUm >= 0 && a == anzahl
            g.kasten(r.x + dx + 3, r.y + 7, r.width, r.height, 26, c(0x1B1440, 50))
            g.kasten(r.x + dx, r.y, r.width, r.height, 26, if (richtig) c(0xB9F0C8) else c(0xFFD23F), if (richtig) c(0x2E9E4F) else TINTE, if (richtig) 7f else 3.5f)
            g.text(a.toString(), r.centerX + dx, r.y + 78, 62, TINTE, true, MITTE)
        }
    }

    override fun vorschau(g: Graphics2D) {
        for ((i, p) in listOf(-56 to -28, 0 to -28, 56 to -28).withIndex()) {
            g.tier(7, p.first, p.second, 0.72)
            g.kreis(p.first + 18, p.second - 24, 10, AKZENT, WEISS, 2f)
            g.text((i + 1).toString(), p.first + 18, p.second - 20, 12, WEISS, true, MITTE)
        }
        g.kasten(-34, 12, 68, 50, 12, c(0xFFD23F), TINTE, 2.5f)
        g.text("3", 0, 52, 38, TINTE, true, MITTE)
    }
}
