// Farbenfreunde – zweite Spielgruppe: Versteckspiel, Schatten zuordnen, Punkte verbinden, Verkleiden.

import java.awt.BasicStroke
import java.awt.Color
import java.awt.Graphics2D
import java.awt.geom.AffineTransform
import java.awt.geom.Arc2D
import java.awt.geom.Line2D
import java.awt.geom.Path2D
import java.awt.geom.Rectangle2D
import java.awt.geom.RoundRectangle2D
import java.awt.image.BufferedImage
import java.awt.geom.Ellipse2D
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.min
import kotlin.math.sin

/** Himmel, Sonne, Wolken und Hügel über die ganze Spielfläche. */
fun Graphics2D.wiesenGrund() {
    color = c(0xCFEBFF); fill(Rectangle2D.Double(SX, SY, SB, SH))
    for (i in 0 until 12) {
        val a = 2 * kotlin.math.PI * i / 12
        linie(SX + 1420 + 66 * cos(a), SY + 110 + 66 * sin(a), SX + 1420 + 86 * cos(a), SY + 110 + 86 * sin(a), c(0xFFC93C), 7f)
    }
    kreis(SX + 1420, SY + 110, 52, c(0xFFD84D))
    for ((wx, wy) in listOf(260.0 to 150.0, 760.0 to 120.0, 1120.0 to 210.0))
        form(wolkenForm(70.0).createTransformedArea(AffineTransform.getTranslateInstance(SX + wx, SY + wy)), WEISS, null)
    oval(SX + 380, SY + 760, 900, 470, c(0xA5DC86))
    oval(SX + 1200, SY + 800, 860, 480, c(0x7CC45C))
}

// ---------------------------------------------------------------------------
//  5 · Versteckspiel
// ---------------------------------------------------------------------------

class Versteck(w: Spielwiese) : Spiel(w) {
    override val name = "Versteckspiel"
    override val stufen = listOf("Leicht", "Schwer")

    /** Ein Versteck: Mitte und Oberkante, dazu die Art der Deckung (Busch, Stein, Zaun, Kiste). */
    class Platz(val x: Double, val y: Double, val art: Int)
    class Tier(val nr: Int, val platz: Int) { var gefundenSeit = -1L; var wackelSeit = -1L }

    val plaetze = listOf(Platz(SX + 190, SY + 490, 0), Platz(SX + 450, SY + 400, 1), Platz(SX + 720, SY + 520, 2),
        Platz(SX + 990, SY + 390, 3), Platz(SX + 1250, SY + 510, 0), Platz(SX + 1440, SY + 370, 1))
    var tiere: List<Tier> = emptyList()
        private set
    private var reihenfolge: List<Int> = emptyList()
    private var dran = 0
    private var weiterUm = -1L
    private val leerSeit = HashMap<Int, Long>()

    val gesucht get() = tiere[reihenfolge[min(dran, reihenfolge.size - 1)]]

    override fun start() {
        val n = if (stufe == 0) 3 else 5
        val orte = plaetze.indices.shuffled(w.zufall).take(n)
        val arten = (0..7).shuffled(w.zufall).take(n)
        tiere = orte.indices.map { Tier(arten[it], orte[it]) }
        reihenfolge = tiere.indices.shuffled(w.zufall)
        dran = 0; weiterUm = -1; leerSeit.clear()
        hilfe()
    }

    override fun hilfe() = w.app.sag("Wo ist ${ARTIKEL[gesucht.nr]} ${TIERE[gesucht.nr].name}?", "Schau genau hin und tipp auf das Tier.")

    /** Mitte des Tiers: versteckt schaut es nur oben heraus, gefunden hüpft es hoch. */
    fun ort(t: Tier): Pair<Double, Double> {
        val p = plaetze[t.platz]
        val versteckt = p.y + if (stufe == 0) -8 else 22
        if (t.gefundenSeit < 0) return Pair(p.x, versteckt)
        val f = min(1.0, (w.zeit - t.gefundenSeit) / 380.0)
        val huepf = if (f < 1) -40 * sin(f * kotlin.math.PI) else 0.0
        return Pair(p.x, versteckt + (p.y - 74 - versteckt) * f + huepf)
    }

    override fun druck(x: Double, y: Double) {
        if (weiterUm >= 0) return
        val i = plaetze.indices.firstOrNull {
            val p = plaetze[it]
            x > p.x - 120 && x < p.x + 120 && y > p.y - 100 && y < p.y + 150
        } ?: return
        val t = tiere.firstOrNull { it.platz == i && it.gefundenSeit < 0 }
        if (t == null) {
            if (tiere.none { it.platz == i }) {
                leerSeit[i] = w.zeit
                w.app.sag("Hier ist niemand.", "Such weiter!")
            }
            return
        }
        if (t === gesucht) {
            t.gefundenSeit = w.zeit
            weiterUm = w.zeit + 1900
            Klang.tier(t.nr)
            w.app.sag("Gefunden!", "Da ist ${ARTIKEL[t.nr]} ${TIERE[t.nr].name}.", AKZENT, 650)
        } else {
            t.wackelSeit = w.zeit
            w.app.sag("Das ist ${ARTIKEL[t.nr]} ${TIERE[t.nr].name}.", "Wir suchen ${TIER_WEN[gesucht.nr]}.")
        }
    }

    override fun tick(): Boolean {
        if (weiterUm >= 0 && w.zeit >= weiterUm) {
            weiterUm = -1
            dran++
            if (dran >= tiere.size) w.geschafft(200) else hilfe()
            return true
        }
        return weiterUm >= 0 || tiere.any { w.zeit - it.wackelSeit < 520 } || leerSeit.values.any { w.zeit - it < 520 }
    }

    private fun maleDeckung(g: Graphics2D, art: Int) {
        when (art) {
            0 -> {                                                 // Busch
                g.kasten(-96, 62, 192, 92, 30, c(0x43A047), TINTE, 3f)
                g.form(wolkenForm(112.0).createTransformedArea(AffineTransform.getTranslateInstance(0.0, 70.0)), c(0x43A047), TINTE, 3f)
                g.kasten(-90, 92, 180, 56, 26, c(0x43A047))
                for ((bx, by) in listOf(-58 to 62, -10 to 34, 44 to 70, 12 to 104, -48 to 112, 66 to 118))
                    g.oval(bx, by, 11, 7, c(0x66BB6A))
            }
            1 -> {                                                 // Stein
                g.oval(0, 86, 118, 86, c(0xB0BEC5), TINTE, 3f)
                g.oval(-40, 46, 26, 14, c(0xCFD8DC))
                g.form(pfad(30, 40, 46, 70, 36, 96, zu = false), null, c(0x78909C), 3f)
            }
            2 -> {                                                 // Zaun
                for (i in -2..2) {
                    val l = i * 44.0 - 21
                    g.form(pfad(l, 22, l + 21, 0, l + 42, 22, l + 42, 156, l, 156), c(0xE0B77A), TINTE, 3f)
                }
                g.kasten(-112, 54, 224, 16, 4, c(0xC9975A), TINTE, 2.5f)
                g.kasten(-112, 112, 224, 16, 4, c(0xC9975A), TINTE, 2.5f)
            }
            else -> {                                              // Kiste
                g.kasten(-106, 0, 212, 150, 8, c(0xD9A15E), TINTE, 3f)
                g.kasten(-106, 0, 212, 26, 6, c(0xC48A45), TINTE, 3f)
                for (lx in listOf(-36, 36)) g.linie(lx, 28, lx, 148, c(0xA9742F), 3f)
                g.form(stern(0.0, 90.0, 24.0, 10.5), c(0xFFD23F), TINTE, 2.5f)
            }
        }
    }

    override fun male(g: Graphics2D) {
        val alt = g.clip
        g.clip(RoundRectangle2D.Double(SX, SY, SB, SH, 52.0, 52.0))
        g.wiesenGrund()
        for ((i, p) in plaetze.withIndex()) {
            val t = tiere.firstOrNull { it.platz == i }
            if (t != null) {
                val (tx, ty) = ort(t)
                val wackel = if (w.zeit - t.wackelSeit < 520) 9 * sin((w.zeit - t.wackelSeit) / 36.0) else 0.0
                g.lokal(tx, ty, wackel) { g.tier(t.nr, 0, 0, 2.0) }
            }
            val leer = leerSeit[i]
            val schuettel = if (leer != null && w.zeit - leer < 520) 7 * sin((w.zeit - leer) / 34.0) else 0.0
            g.lokal(p.x + schuettel, p.y) { maleDeckung(g, p.art) }
        }
        g.clip = alt

        // Anzeige: Wer wird gesucht?
        val gs = gesucht
        g.kasten(SX + 30, SY + 24, 470, 86, 43, WEISS, TINTE, 3f)
        g.text("Wo ist", SX + 60, SY + 78, 28, TINTE)
        g.kreis(SX + 196, SY + 67, 36, c(0xFFF3C4), TINTE, 2.5f)
        g.tier(gs.nr, SX + 196, SY + 67, 0.82)
        g.text(TIERE[gs.nr].name + "?", SX + 244, SY + 78, 28, TINTE, true, LINKS, 230)
        for (i in tiere.indices)
            g.kreis(SX + 540 + i * 38, SY + 67, 14, if (i < dran) c(0x43A047) else c(0xFFFFFF), TINTE, 2.5f)
    }

    override fun vorschau(g: Graphics2D) {
        g.tier(0, 0, -30, 1.5)
        g.lokal(0, -8, 0.0, 0.72) { maleDeckung(g, 0) }
    }
}

// ---------------------------------------------------------------------------
//  6 · Schatten zuordnen
// ---------------------------------------------------------------------------

private val schattenBilder = HashMap<Int, BufferedImage>()

/** Der Schatten eines Tiers: seine ganze Zeichnung, einfarbig dunkel. */
fun schattenBild(tier: Int): BufferedImage = schattenBilder.getOrPut(tier) {
    val b = BufferedImage(256, 256, BufferedImage.TYPE_INT_ARGB)
    val g = b.createGraphics()
    schoen(g)
    g.translate(128, 128); g.scale(3.2, 3.2)
    g.tier(tier, 0, 0, 1.0)
    g.dispose()
    val pix = pixelLesen(b)
    for (i in pix.indices) pix[i] = (pix[i] and (0xFF shl 24)) or 0x3A3550
    pixelSchreiben(b, pix)
    b
}

class Schatten(w: Spielwiese) : Spiel(w) {
    override val name = "Schatten zuordnen"
    override val stufen = listOf("Leicht", "Schwer")

    class Stueck(val tier: Int, val hx: Double, val hy: Double, val sx: Double, val sy: Double) {
        var x = hx; var y = hy
        var fest = false
        var flugSeit = -1L; var vonX = 0.0; var vonY = 0.0; var nachX = 0.0; var nachY = 0.0
    }

    var stuecke: List<Stueck> = emptyList()
        private set
    private var griff: Stueck? = null
    private var gx = 0.0
    private var gy = 0.0

    override fun start() {
        val n = if (stufe == 0) 3 else 5
        val arten = (0..7).shuffled(w.zufall).take(n)
        val schattenPlatz = (0 until n).shuffled(w.zufall)
        stuecke = arten.indices.map { i ->
            Stueck(arten[i], SX + SB * (i + 1) / (n + 1), SY + 220, SX + SB * (schattenPlatz[i] + 1) / (n + 1), SY + 520)
        }
        griff = null
        hilfe()
    }

    override fun hilfe() = w.app.sag("Schatten", "Zieh jedes Tier auf seinen Schatten.")

    private fun fliege(s: Stueck, nachX: Double, nachY: Double) {
        s.flugSeit = w.zeit; s.vonX = s.x; s.vonY = s.y; s.nachX = nachX; s.nachY = nachY
    }

    override fun druck(x: Double, y: Double) {
        val s = stuecke.lastOrNull { !it.fest && it.flugSeit < 0 && hypot(x - it.x, y - it.y) < 95 } ?: return
        griff = s; gx = x - s.x; gy = y - s.y
    }

    override fun zieh(x: Double, y: Double) {
        val s = griff ?: return
        s.x = (x - gx).coerceIn(SX + 70, SX + SB - 70)
        s.y = (y - gy).coerceIn(SY + 70, SY + SH - 70)
    }

    override fun los() {
        val s = griff ?: return
        griff = null
        val nah = stuecke.filter { hypot(s.x - it.sx, s.y - it.sy) < 125 }.minByOrNull { hypot(s.x - it.sx, s.y - it.sy) }
        if (nah === s) {
            s.fest = true
            fliege(s, s.sx, s.sy)
            Klang.tier(s.tier)
            w.app.sag("Genau!", "Das ist der Schatten ${TIER_WESSEN[s.tier]}.", AKZENT, 650)
            if (stuecke.all { it.fest }) w.geschafft(1700)
        } else {
            fliege(s, s.hx, s.hy)
            if (nah != null) w.app.sag("Das passt nicht ganz.", "Schau dir die Form genau an.")
        }
    }

    override fun tick(): Boolean {
        var bewegt = griff != null
        for (s in stuecke) if (s.flugSeit >= 0) {
            val f = min(1.0, (w.zeit - s.flugSeit) / 300.0)
            val weich = 1 - (1 - f) * (1 - f)
            s.x = s.vonX + (s.nachX - s.vonX) * weich
            s.y = s.vonY + (s.nachY - s.vonY) * weich
            if (f >= 1) s.flugSeit = -1
            bewegt = true
        }
        return bewegt
    }

    override fun male(g: Graphics2D) {
        g.text("Zieh jedes Tier auf seinen Schatten.", SX + SB / 2, SY + 72, 30, TINTE, true, MITTE)
        g.kasten(SX + 40, SY + 400, SB - 80, 250, 40, c(0xFFF3C4))
        for (s in stuecke) {
            g.oval(s.sx, s.sy + 92, 96, 16, c(0xE8D9A8))
            g.drawImage(schattenBild(s.tier), (s.sx - 88).toInt(), (s.sy - 88).toInt(), 176, 176, null)
            if (!s.fest) g.kreis(s.hx, s.hy, 100, null, c(0xEDE3D0), 4f)          // der leere Startplatz
        }
        for (s in stuecke.sortedBy { if (it === griff) 2 else if (it.fest) 0 else 1 }) {
            if (s === griff) g.oval(s.x + 8, s.y + 96, 80, 12, c(0x1B1440, 40))
            g.tier(s.tier, s.x, s.y, if (s === griff) 2.35 else 2.2)
            if (s.fest && s.flugSeit < 0) g.form(stern(s.sx + 84, s.sy - 78, 20.0, 9.0), c(0xFFC107), TINTE, 2.5f)
        }
    }

    override fun vorschau(g: Graphics2D) {
        g.drawImage(schattenBild(5), 0, -48, 104, 104, null)
        g.tier(5, -44, 0, 1.3)
    }
}

// ---------------------------------------------------------------------------
//  7 · Punkte verbinden
// ---------------------------------------------------------------------------

/** Ein Punktebild: Name mit Artikel, Farbe des fertigen Bilds, Punkte im Feld 0..100. */
class PunkteBild(val name: String, val farbe: Color, val punkte: List<Pair<Double, Double>>)

private fun pb(name: String, farbe: Int, vararg p: Int) =
    PunkteBild(name, c(farbe), (p.indices step 2).map { Pair(p[it].toDouble(), p[it + 1].toDouble()) })

val PUNKTE_LEICHT = listOf(
    PunkteBild("ein Stern", c(0xFFC107), (0 until 10).map {
        val r = if (it % 2 == 0) 46.0 else 20.0
        val a = bogenmass(-90.0 + 36 * it)
        Pair(50 + r * cos(a), 54 + r * sin(a))
    }),
    pb("ein Haus", 0xFF8A65, 18, 92, 18, 50, 50, 16, 82, 50, 82, 92),
    pb("ein Fisch", 0x4FC3F7, 6, 50, 30, 26, 58, 30, 76, 43, 94, 26, 94, 74, 76, 57, 58, 70, 30, 74),
    pb("ein Segelboot", 0x64B5F6, 10, 68, 44, 68, 44, 10, 82, 56, 56, 56, 56, 68, 90, 68, 76, 90, 24, 90),
    pb("ein Diamant", 0x80DEEA, 18, 36, 34, 14, 66, 14, 82, 36, 50, 90),
    pb("eine Krone", 0xFFC107, 14, 86, 8, 32, 30, 54, 50, 22, 70, 54, 92, 32, 86, 86),
    pb("eine Katze", 0xFFB74D, 18, 10, 36, 28, 64, 28, 82, 10, 86, 50, 72, 78, 50, 90, 28, 78, 14, 50),
)
val PUNKTE_SCHWER = listOf(
    pb("ein Herz", 0xEF5350, 50, 30, 62, 16, 80, 16, 92, 32, 88, 52, 70, 72, 50, 90, 30, 72, 12, 52, 8, 32, 20, 16, 38, 16),
    pb("eine Rakete", 0xB0BEC5, 50, 5, 66, 26, 66, 58, 84, 82, 66, 74, 57, 74, 50, 92, 43, 74, 34, 74, 16, 82, 34, 58, 34, 26),
    pb("ein Tannenbaum", 0x43A047, 50, 6, 68, 30, 58, 30, 76, 54, 64, 54, 84, 80, 56, 80, 56, 94, 44, 94, 44, 80, 16, 80,
        36, 54, 24, 54, 42, 30, 32, 30),
    pb("ein Auto", 0xE53935, 6, 74, 6, 56, 24, 52, 34, 32, 66, 32, 78, 52, 94, 56, 94, 74, 84, 74, 76, 86, 66, 74, 36, 74,
        26, 86, 16, 74),
    pb("ein Haus mit Schornstein", 0xFF8A65, 14, 94, 14, 50, 4, 50, 50, 10, 62, 20, 62, 10, 74, 10, 74, 31, 96, 50, 86, 50, 86, 94),
)

class Punkte(w: Spielwiese) : Spiel(w) {
    override val name = "Punkte verbinden"
    override val stufen = listOf("Leicht", "Schwer")

    var bild: PunkteBild = PUNKTE_LEICHT[0]
        private set
    var naechster = 0               // so viele Punkte sind schon verbunden
        private set
    private var fertigSeit = -1L
    private val falschSeit = HashMap<Int, Long>()
    private var mausX = 0.0
    private var mausY = 0.0
    private var unten = false

    private val mass = 5.6
    private val x0 = SX + SB / 2 - 280
    private val y0 = SY + 66

    override val feierKnopf: Pair<String, () -> Unit>
        get() = Pair("Ausmalen") {
            val b = bild                                         // die Umrisse wandern aufs Malblatt
            w.app.ausmalen { g ->
                val umriss = Path2D.Double()
                for ((i, p) in b.punkte.withIndex()) {
                    val x = BLATT_B / 2.0 - 280 + p.first * 5.6; val y = BLATT_H / 2.0 - 280 + p.second * 5.6
                    if (i == 0) umriss.moveTo(x, y) else umriss.lineTo(x, y)
                }
                umriss.closePath()
                g.form(umriss, WEISS, TINTE, 8f)
            }
        }

    override fun start() {
        val liste = if (stufe == 0) PUNKTE_LEICHT else PUNKTE_SCHWER
        bild = liste.filter { it !== bild }.let { it[w.zufall.nextInt(it.size)] }
        naechster = 0; fertigSeit = -1; falschSeit.clear(); unten = false
        hilfe()
    }

    override fun hilfe() {
        if (naechster == 0) w.app.sag("Punkte verbinden", "Fang bei der Eins an und zähl weiter.")
        else w.app.sag("Weiter!", "Such die ${naechster + 1}.")
    }

    fun ort(i: Int) = Pair(x0 + bild.punkte[i].first * mass, y0 + bild.punkte[i].second * mass)

    private fun pruefe(x: Double, y: Double, getippt: Boolean) {
        if (fertigSeit >= 0) return
        val i = bild.punkte.indices.minByOrNull { hypot(x - ort(it).first, y - ort(it).second) } ?: return
        if (hypot(x - ort(i).first, y - ort(i).second) > 38) return
        if (i == naechster) {
            naechster++
            Klang.plop()
            if (naechster == bild.punkte.size) {
                fertigSeit = w.zeit
                Klang.glitzer()
                w.app.sag("Fertig!", "Das ist ${bild.name}.", AKZENT, 300)
                w.geschafft(2000)
            } else w.app.sag(ZAHLWORT[naechster], "Und jetzt die ${naechster + 1}.")
        } else if (getippt && i > naechster) {
            falschSeit[i] = w.zeit
            w.app.sag("Das ist die ${i + 1}.", "Such die ${naechster + 1}.")
        }
    }

    override fun druck(x: Double, y: Double) { unten = true; mausX = x; mausY = y; pruefe(x, y, true) }
    override fun zieh(x: Double, y: Double) { mausX = x; mausY = y; pruefe(x, y, false) }
    override fun los() { unten = false }

    override fun tick() = unten || fertigSeit >= 0 || stufe == 0 || falschSeit.values.any { w.zeit - it < 520 }

    override fun male(g: Graphics2D) {
        g.kasten(x0 - 40, y0 - 30, 640, 590, 30, c(0xFFFBF2), c(0xF0E2C8), 3f)
        val n = bild.punkte.size
        if (fertigSeit >= 0) {
            val umriss = Path2D.Double()
            for (i in 0 until n) { val (x, y) = ort(i); if (i == 0) umriss.moveTo(x, y) else umriss.lineTo(x, y) }
            umriss.closePath()
            val f = min(1.0, (w.zeit - fertigSeit) / 700.0)
            g.form(umriss, Color(bild.farbe.red, bild.farbe.green, bild.farbe.blue, (255 * f).toInt()), TINTE, 8f)
            g.text("Das ist ${bild.name}!", SX + SB / 2, y0 + 606, 30, TINTE, true, MITTE)
            return
        }
        g.color = TINTE; g.stroke = strich(8f)
        for (i in 1 until naechster) g.draw(Line2D.Double(ort(i - 1).first, ort(i - 1).second, ort(i).first, ort(i).second))
        if (unten && naechster > 0) {                        // die Linie folgt dem Finger
            g.color = c(0x6C4DF2, 170)
            g.stroke = BasicStroke(6f, BasicStroke.CAP_ROUND, BasicStroke.JOIN_ROUND, 10f, floatArrayOf(4f, 14f), 0f)
            g.draw(Line2D.Double(ort(naechster - 1).first, ort(naechster - 1).second, mausX, mausY))
        }
        for (i in 0 until n) {
            val (x, y) = ort(i)
            val falsch = falschSeit[i]
            val dx = if (falsch != null && w.zeit - falsch < 520) 7 * sin((w.zeit - falsch) / 30.0) else 0.0
            val verbunden = i < naechster
            if (i == naechster && stufe == 0) {              // leicht: der nächste Punkt pulsiert
                val puls = 26 + 6 * abs(sin(w.zeit / 260.0))
                g.kreis(x, y, puls, c(0x6C4DF2, 60))
            }
            g.kreis(x + dx, y, 19, if (verbunden) AKZENT else WEISS, TINTE, 3f)
            g.text((i + 1).toString(), x + dx, y + 6.5, 18, if (verbunden) WEISS else TINTE, true, MITTE)
        }
    }

    override fun vorschau(g: Graphics2D) {
        val p = PUNKTE_LEICHT[0].punkte.map { Pair((it.first - 50) * 1.75, (it.second - 54) * 1.75) }
        g.color = TINTE; g.stroke = strich(4.5f)
        for (i in 1..6) g.draw(Line2D.Double(p[i - 1].first, p[i - 1].second, p[i].first, p[i].second))
        for ((i, q) in p.withIndex()) {
            g.kreis(q.first, q.second, 10.5, if (i <= 6) AKZENT else WEISS, TINTE, 2f)
            g.text((i + 1).toString(), q.first, q.second + 4.5, 11, if (i <= 6) WEISS else TINTE, true, MITTE)
        }
    }
}

// ---------------------------------------------------------------------------
//  8 · Verkleiden
// ---------------------------------------------------------------------------

/** Eine Figur zum Verkleiden: wo Hut, Brille und Halsschmuck sitzen (in den Maßen der Figur). */
class Modell(val name: String, val mass: Double, val hut: Pair<Double, Double>, val augen: Pair<Double, Double>,
             val augenAbstand: Double, val hals: Pair<Double, Double>, val zubehoer: Double,
             val male: (Graphics2D) -> Unit)

val MODELLE = listOf(
    Modell("Kleks", 4.4, 0.0 to -42.0, 0.0 to -8.0, 13.0, 0.0 to 30.0, 1.0) { it.kleks(0, 0, false) },
    Modell("Katze", 5.0, 0.0 to -27.0, 0.0 to -14.0, 7.0, 0.0 to 3.5, 0.55) { it.tier(0, 0, 0, 1.0) },
    Modell("Hund", 5.0, 0.0 to -28.0, 0.0 to -18.0, 7.0, 0.0 to 4.0, 0.55) { it.tier(1, 0, 0, 1.0) },
    Modell("Hase", 5.0, 0.0 to -18.0, 0.0 to -9.0, 6.0, 0.0 to 6.5, 0.5) { it.tier(5, 0, 0, 1.0) },
)
val HUETE = listOf("Krone", "Zylinder", "Partyhut", "Piratenhut", "Bommelmütze", "Blumenkranz")
val BRILLEN = listOf("Sonnenbrille", "Runde Brille", "Sternbrille")
val HALSSCHMUCK = listOf("Fliege", "Schal", "Perlenkette")

/** Hüte sitzen mit ihrer Unterkante auf dem Nullpunkt. */
fun Graphics2D.hut(nr: Int) {
    when (nr) {
        0 -> {
            form(pfad(-22, 0, -25, -24, -11, -11, 0, -28, 11, -11, 25, -24, 22, 0), c(0xFFC107), TINTE, 2f)
            kasten(-22, -5, 44, 7, 2, c(0xFFA000), TINTE, 2f)
            kreis(-25, -25, 3, c(0xE53935), TINTE, 1.2f); kreis(0, -29, 3, c(0x1E88E5), TINTE, 1.2f); kreis(25, -25, 3, c(0x43A047), TINTE, 1.2f)
        }
        1 -> {
            kasten(-17, -38, 34, 36, 3, c(0x37474F), TINTE, 2f)
            kasten(-17, -14, 34, 8, 0, c(0xE53935), TINTE, 1.5f)
            kasten(-27, -5, 54, 8, 4, c(0x37474F), TINTE, 2f)
        }
        2 -> {
            form(pfad(-18, 0, 0, -42, 18, 0), c(0xF06292), TINTE, 2f)
            linie(-11, -14, 9, -22, c(0xFFF59D), 4f); linie(-5, -30, 4, -33, c(0xFFF59D), 4f); linie(-15, -3, 15, -9, c(0x4FC3F7), 4f)
            form(pfad(-18, 0, 0, -42, 18, 0), null, TINTE, 2f)
            kreis(0, -43, 6, c(0xFFD23F), TINTE, 1.8f)
        }
        3 -> {
            val umriss = Path2D.Double()
            umriss.moveTo(-32.0, 0.0); umriss.quadTo(-22.0, -16.0, -12.0, -10.0); umriss.quadTo(0.0, -40.0, 12.0, -10.0)
            umriss.quadTo(22.0, -16.0, 32.0, 0.0); umriss.closePath()
            form(umriss, c(0x263238), TINTE, 2f)
            kreis(0, -14, 5, WEISS)
            linie(-6, -6, 6, -1, WEISS, 2.2f); linie(6, -6, -6, -1, WEISS, 2.2f)
        }
        4 -> {
            form(Arc2D.Double(-22.0, -30.0, 44.0, 52.0, 0.0, 180.0, Arc2D.CHORD), c(0xE53935), TINTE, 2f)
            kasten(-24, -8, 48, 10, 5, WEISS, TINTE, 2f)
            kreis(0, -32, 7, WEISS, TINTE, 2f)
        }
        else -> {
            color = c(0x43A047); stroke = strich(5f)
            draw(Arc2D.Double(-24.0, -14.0, 48.0, 22.0, 0.0, 180.0, Arc2D.OPEN))
            val farben = listOf(c(0xF06292), c(0xFFD23F), c(0x7E57C2), c(0xFF7043), c(0x4FC3F7))
            for (i in 0 until 5) {
                val a = kotlin.math.PI * (0.08 + 0.21 * i)
                val bx = -24 * cos(a); val by = -3 - 11 * sin(a)
                for (k in 0 until 5) kreis(bx + 4 * cos(k * 1.257), by + 4 * sin(k * 1.257), 3, farben[i])
                kreis(bx, by, 2.2, c(0xFFF59D))
            }
        }
    }
}

/** Brillen liegen mit ihrer Mitte auf dem Nullpunkt; [d] ist der halbe Abstand der Augen. */
fun Graphics2D.brille(nr: Int, d: Double) {
    when (nr) {
        0 -> {
            linie(-d + 6, -2, d - 6, -2, TINTE, 2.4f)
            linie(-d - 9, -3, -d - 15, -7, TINTE, 2.4f); linie(d + 9, -3, d + 15, -7, TINTE, 2.4f)
            kasten(-d - 10, -8, 20, 15, 6, c(0x263238), TINTE, 2f); kasten(d - 10, -8, 20, 15, 6, c(0x263238), TINTE, 2f)
            linie(-d - 5, -4, -d + 1, -4, c(0xFFFFFF, 150), 2f); linie(d - 5, -4, d + 1, -4, c(0xFFFFFF, 150), 2f)
        }
        1 -> {
            linie(-d + 10, 0, d - 10, 0, c(0xD32F2F), 2.6f)
            kreis(-d, 0, 10.5, c(0xFFFFFF, 90), c(0xD32F2F), 3f); kreis(d, 0, 10.5, c(0xFFFFFF, 90), c(0xD32F2F), 3f)
        }
        else -> {
            linie(-d + 8, 0, d - 8, 0, c(0xAD1457), 2.6f)
            form(stern(-d, 0.0, 13.0, 6.0), c(0xFFD23F, 210), c(0xAD1457), 2.4f)
            form(stern(d, 0.0, 13.0, 6.0), c(0xFFD23F, 210), c(0xAD1457), 2.4f)
        }
    }
}

/** Halsschmuck liegt mit seiner Mitte auf dem Nullpunkt. */
fun Graphics2D.halsschmuck(nr: Int) {
    when (nr) {
        0 -> {
            form(pfad(-17, -9, -17, 9, 0, 0), c(0xE53935), TINTE, 2f)
            form(pfad(17, -9, 17, 9, 0, 0), c(0xE53935), TINTE, 2f)
            kreis(0, 0, 4.5, c(0xB71C1C), TINTE, 1.8f)
        }
        1 -> {
            kasten(5, 0, 11, 26, 3, c(0x1E88E5), TINTE, 2f)
            linie(6, 18, 15, 18, WEISS, 2f); linie(6, 12, 15, 12, WEISS, 2f)
            kasten(-21, -6, 42, 12, 6, c(0x1E88E5), TINTE, 2f)
        }
        else -> for (i in 0 until 7) {
            val a = kotlin.math.PI * (0.12 + 0.127 * i)
            kreis(-20 * cos(a), -4 + 13 * sin(a), 3.6, if (i % 2 == 0) c(0xF8BBD0) else WEISS, TINTE, 1.5f)
        }
    }
}

class Verkleiden(w: Spielwiese) : Spiel(w) {
    override val name = "Verkleiden"
    override val stufen = listOf("Frei")

    var modell = 0
    var hutNr = -1
    var brilleNr = -1
    var halsNr = -1

    override fun start() {
        hutNr = -1; brilleNr = -1; halsNr = -1
        hilfe()
    }

    override fun hilfe() = w.app.sag("Verkleiden", "Such Hut, Brille und Schmuck aus. Dann mach ein Foto!")

    /** Zeichnet die Figur mit allem, was sie gerade trägt. */
    fun maleFigur(g: Graphics2D, cx: Double, cy: Double, faktor: Double) {
        val m = MODELLE[modell]
        val s = m.mass * faktor
        g.oval(cx, cy + 40 * s, 30 * s, 4.5 * s, c(0x7A5C2E, 50))
        g.lokal(cx, cy, 0.0, s) { m.male(g) }
        if (halsNr >= 0) g.lokal(cx + m.hals.first * s, cy + m.hals.second * s, 0.0, s * m.zubehoer) { g.halsschmuck(halsNr) }
        if (brilleNr >= 0) g.lokal(cx + m.augen.first * s, cy + m.augen.second * s, 0.0, s * m.zubehoer) { g.brille(brilleNr, m.augenAbstand / m.zubehoer) }
        if (hutNr >= 0) g.lokal(cx + m.hut.first * s, cy + m.hut.second * s, 0.0, s * m.zubehoer) { g.hut(hutNr) }
    }

    private fun maleBuehne(g: Graphics2D, x: Double, y: Double, b: Double, h: Double) {
        g.kasten(x, y, b, h, 30, c(0xFFF3C4))
        g.oval(x + b / 2, y + h * 0.52, b * 0.36, h * 0.42, c(0xFFFBE6))
    }

    private fun foto() {
        val b = BufferedImage(MB, MH, BufferedImage.TYPE_INT_RGB)
        val g = b.createGraphics()
        schoen(g)
        g.scale(K, K)
        g.color = c(0xFFF3C4); g.fillRect(0, 0, BLATT_B, BLATT_H)
        g.oval(BLATT_B / 2.0, BLATT_H * 0.52, BLATT_B * 0.3, BLATT_H * 0.42, c(0xFFFBE6))
        maleFigur(g, BLATT_B / 2.0, BLATT_H / 2.0 + 30, 1.25)
        g.dispose()
        if (w.app.speichereBild(b, "Foto")) {
            Klang.ding()
            w.app.sag("Klick!", "Dein Foto liegt bei Meine Bilder.")
            w.geschafft(700)
        } else w.app.sag("Oh nein!", "Das Foto konnte ich nicht speichern.")
    }

    private fun feld(g: Graphics2D, x: Double, y: Double, gewaehlt: Boolean, bild: () -> Unit, aktion: () -> Unit) {
        g.kasten(x, y + 4, 92, 92, 18, c(0x7A5C2E, 36))
        g.kasten(x, y, 92, 92, 18, if (gewaehlt) c(0xEFEAFF) else WEISS, if (gewaehlt) AKZENT else c(0xE8DCC4), if (gewaehlt) 5f else 3f)
        g.lokal(x + 46, y + 46) { bild() }
        if (!w.belegt) w.app.knopf(RoundRectangle2D.Double(x, y, 92.0, 92.0, 36.0, 36.0), aktion)
    }

    private fun rundKnopf(g: Graphics2D, cx: Double, cy: Double, nachLinks: Boolean, aktion: () -> Unit) {
        g.kreis(cx, cy + 4, 38, c(0x7A5C2E, 40))
        g.kreis(cx, cy, 38, c(0xFFD23F), TINTE, 3f)
        val s = if (nachLinks) -1 else 1
        g.form(pfad(cx - 10 * s, cy - 16, cx - 10 * s, cy + 16, cx + 16 * s, cy), TINTE, TINTE, 2f)
        if (!w.belegt) w.app.knopf(Ellipse2D.Double(cx - 44, cy - 44, 88.0, 88.0), aktion)
    }

    private fun grossKnopf(g: Graphics2D, x: Double, y: Double, b: Double, name: String, grund: Color, aktion: () -> Unit) {
        g.kasten(x, y + 5, b, 80, 40, c(0x1B1440, 40))
        g.kasten(x, y, b, 80, 40, grund, TINTE, 3f)
        g.text(name, x + b / 2, y + 49, 24, TINTE, true, MITTE, (b - 30).toInt())
        if (!w.belegt) w.app.knopf(RoundRectangle2D.Double(x, y, b, 80.0, 80.0, 80.0), aktion)
    }

    override fun male(g: Graphics2D) {
        maleBuehne(g, SX + 40, SY + 40, 860.0, 620.0)
        maleFigur(g, SX + 470, SY + 372, 1.0)
        g.text(MODELLE[modell].name, SX + 72, SY + 96, 30, TINTE)
        rundKnopf(g, SX + 112, SY + 360, true) { wechsle(-1) }
        rundKnopf(g, SX + 828, SY + 360, false) { wechsle(1) }

        val lx = SX + 934
        g.text("Hüte", lx, SY + 76, 24, TINTE)
        for (i in HUETE.indices) feld(g, lx + i * 102, SY + 92, hutNr == i, { g.lokal(0, 22, 0.0, 1.25) { g.hut(i) } }) {
            hutNr = if (hutNr == i) -1 else i
            w.app.sag(HUETE[i], if (hutNr == i) "Steht dir gut!" else "Wieder abgesetzt.")
        }
        g.text("Brillen", lx, SY + 236, 24, TINTE)
        for (i in BRILLEN.indices) feld(g, lx + i * 102, SY + 252, brilleNr == i, { g.lokal(0, 2, 0.0, 1.35) { g.brille(i, 13.0) } }) {
            brilleNr = if (brilleNr == i) -1 else i
            w.app.sag(BRILLEN[i], if (brilleNr == i) "Sehr schick!" else "Wieder abgesetzt.")
        }
        g.text("Für den Hals", lx, SY + 396, 24, TINTE)
        for (i in HALSSCHMUCK.indices) feld(g, lx + i * 102, SY + 412, halsNr == i, { g.lokal(0, if (i == 1) -6 else 0, 0.0, 1.5) { g.halsschmuck(i) } }) {
            halsNr = if (halsNr == i) -1 else i
            w.app.sag(HALSSCHMUCK[i], if (halsNr == i) "Wie hübsch!" else "Wieder abgelegt.")
        }
        grossKnopf(g, lx, SY + 566, 280.0, "Überrasch mich!", c(0xD6F0FF)) {
            hutNr = w.zufall.nextInt(HUETE.size); brilleNr = w.zufall.nextInt(BRILLEN.size); halsNr = w.zufall.nextInt(HALSSCHMUCK.size)
            Klang.glitzer()
            w.app.sag("Simsalabim!", "${HUETE[hutNr]}, ${BRILLEN[brilleNr]} und ${HALSSCHMUCK[halsNr]}.")
        }
        grossKnopf(g, lx + 300, SY + 566, 300.0, "Foto machen", c(0xB9F0C8)) { foto() }
    }

    private fun wechsle(schritt: Int) {
        modell = (modell + schritt + MODELLE.size) % MODELLE.size
        w.app.sag(MODELLE[modell].name, "Wen ziehen wir heute an?")
    }

    override fun vorschau(g: Graphics2D) {
        g.kleks(0, 22, false, 1.35)
        g.lokal(0, 22 - 42 * 1.35, 0.0, 1.35) { g.hut(0) }
        g.lokal(0, 22 - 8 * 1.35, 0.0, 1.35) { g.brille(0, 13.0) }
    }
}
