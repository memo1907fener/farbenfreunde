// Farbenfreunde – die Oberfläche: zeichnen, Bedienung, Speichern, Galerie, Einstellungen.
//
//  Die ganze Oberfläche ist für 1600 x 960 Punkte gezeichnet und wird auf die
//  Fenstergröße vergrößert oder verkleinert. Jeder gezeichnete Knopf meldet
//  sich beim Zeichnen mit seiner Form an; ein Klick sucht den passenden Knopf.
//
//  Diese Datei kennt weder Windows noch Android: Fenster, Zeit, Dateien, Ton und
//  Updates kommen über Gastgeber, Uhr, Speicher, Sprecher und Plattform herein.

import java.awt.AlphaComposite
import java.awt.BasicStroke
import java.awt.Color
import java.awt.GradientPaint
import java.awt.Graphics2D
import java.awt.Rectangle
import java.awt.Shape
import java.awt.geom.AffineTransform
import java.awt.geom.Arc2D
import java.awt.geom.Ellipse2D
import java.awt.geom.Line2D
import java.awt.geom.Rectangle2D
import java.awt.geom.RoundRectangle2D
import java.awt.image.BufferedImage
import kotlin.math.atan2
import kotlin.math.ceil
import kotlin.math.cos
import kotlin.math.floor
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin
import kotlin.random.Random

const val VB = 1600                 // Breite der gezeichneten Oberfläche
const val VH = 960                  // Höhe der gezeichneten Oberfläche
const val MX = 232                  // linke obere Ecke des Blatts
const val MY = 100
const val STREIFEN = 100.0          // Höhe der Streifen über und unter dem Blatt (breite Anordnung)

val DICKEN = listOf(4.0, 9.0, 16.0, 26.0)
val DICKEN_NAMEN = listOf("Ganz dünn", "Dünn", "Dick", "Ganz dick")

val LOB = listOf("Wow, das wird toll!", "Du malst ja super!", "So schöne Farben!", "Das gefällt mir richtig gut!")
val AUFGABEN = listOf(
    "Malst du mir eine Sonne?", "Kannst du ein Haus malen?", "Mal doch mal einen Regenbogen!",
    "Wie sieht dein Lieblingstier aus?", "Malst du einen Baum mit Äpfeln?", "Kannst du das Meer malen?",
    "Mal ein Bild für jemanden, den du lieb hast!", "Mal mal ein lustiges Monster!",
)

// ---- Wo die Knöpfe liegen (Mittelpunkte in der gezeichneten Oberfläche) -------

fun werkzeugOrt(werkzeug: Int): Pair<Double, Double> {
    val platz = WERKZEUG_REIHE.indexOf(werkzeug)
    return Pair(if (platz % 2 == 0) 68.0 else 164.0, 180.0 + (platz / 2) * 94)
}
fun farbOrt(i: Int) = Pair(275.0 + i * 62, 878.0)
fun dickeOrt(i: Int) = Pair(listOf(44.0, 82.0, 130.0, 184.0)[i], 794.0)
fun reiterOrt(i: Int) = Pair(1364 + 27.5 + i * 55, 136.0)
fun vorlageOrt(i: Int) = Pair(if (i % 2 == 0) 1422.0 else 1526.0, 262.0 + (i / 2) * 148)
val SPIEGEL_ORT = Pair(116.0, 872.0)

class Knopf(val form: Shape, val aktion: () -> Unit)

class MalApp(val host: Gastgeber) {
    val bild = Malbild()

    // ---- Zustand der Oberfläche ---------------------------------------------
    var werkzeug = 0
    var stempelArt = 0              // 0 kein Stempel, sonst F_FORM, F_TIER, F_STICKER
    var stempelNr = 0
    var farbIndex = 1               // Platz in PALETTE; PALETTE.size = eigene Farbe
    var eigeneFarbe: Color = c(0xFF4FA3)
    var dicke = 1
    var muster = 0                  // Platz in MUSTER
    var spiegel = 0                 // 0 aus, 1 Spiegel, 2 Kaleidoskop
    var reiter = 1                  // 0 Formen, 1 Tiere, 2 Welten, 3 Sticker
    var sprechen = true
    var geraeusche = true           // Tiergeräusche, Plop und Töne
    var tempo = 1                   // Sprechtempo: 0 langsam, 1 normal, 2 schnell
    var overlay = 0                 // 0 nichts, 1 Galerie, 2 Farbmischer, 3 Elternfrage, 4 Einstellungen
    var auswahl = -1L               // Nummer der mit der Hand angefassten Figur
    var modus = 0                   // 0 Malen, 1 Spielewiese
    var stickerSeite = 0            // 0 normale Sticker, 1 Belohnungs-Sticker
    val wiese = Spielwiese(this)
    /** Wo die Knöpfe der oberen Leiste gerade liegen (Name -> Mittelpunkt). */
    val leistenOrte = HashMap<String, Pair<Double, Double>>()
    var bewegungAn = true           // Wackeln und Blinzeln (im Probelauf abgeschaltet)

    private var blaseTitel = "Hallo!"
    private var blaseText = "Ich bin Kleks. Such dir eine Farbe aus!"
    private var blaseFarbe: Color = AKZENT

    private val knoepfe = ArrayList<Knopf>()
    private val overlayKnoepfe = ArrayList<Knopf>()
    private var overlayFlaeche: Rectangle2D = Rectangle2D.Double()

    private var stempelAktiv = false
    private var sx = 0.0; private var sy = 0.0; private var sgr = 0.0
    private var mausX = Double.NaN; private var mausY = Double.NaN
    private var striche = 0
    private var kleksBis = 0L

    // Hand: 0 nichts, 1 verschieben, 2 drehen und vergrößern
    private var handModus = 0
    private var gezogen = false
    private var druckX = 0.0; private var druckY = 0.0
    private var startX = 0.0; private var startY = 0.0
    private var startWinkel = 0.0; private var startGroesse = 0.0
    private var startA = 0.0; private var startD = 1.0

    // Bewegungen der Figuren
    private val wackelt = HashMap<Long, Long>()         // Figur -> Startzeit
    private val blinzelAb = HashMap<Long, Long>()       // Figur -> nächster Lidschlag
    private val augenZu = HashSet<Long>()

    private var galerie: List<BildEintrag> = emptyList()
    private val daumenLaedt = HashSet<String>()
    // Einstellungen und Update
    private var updateStand = ""
    private var updateNeu: String? = null
    private var updateLaeuft = false
    private var loeschenBestaetigen = false
    // Drucken
    private var druckBild: BufferedImage? = null
    private var bon: Bon? = null
    private var bonAnsicht: BufferedImage? = null
    private var druckGross = true
    private var druckStand = ""
    private var druckFehler = false
    private var druckLaeuft = false
    private var seite = 0
    private val daumen = HashMap<String, BufferedImage>()
    private val weltDaumen = arrayOfNulls<BufferedImage>(WELTEN.size)
    private var frageA = 7; private var frageB = 8
    private var antworten = listOf(15, 14, 17)

    private val spruehTimer = Uhr(30) { neuMalen(bild.spruehen()) }
    private val kleksTimer: Uhr = Uhr(70) { kleksTick() }
    private val lebenTimer = Uhr(50) { lebenTick() }
    private var letzterTick = 0L
    private val spielTimer = Uhr(33) {
        val jetzt = jetztMs()
        val dt = (jetzt - letzterTick).coerceIn(0L, 100L)
        letzterTick = jetzt
        if (modus == 1 && wiese.tick(dt)) host.neuZeichnen()
    }

    private fun kleksTick() {
        // nur die Ecke mit Kleks neu zeichnen, solange er spricht
        val f = faktor()
        if (breit && modus == 0) host.neuZeichnen((ox() + bx0 * f).toInt(), (oy() + 12 * f).toInt(), (124 * f).toInt(), ((STREIFEN + 4) * f).toInt())
        else host.neuZeichnen((ox() + 1440 * f).toInt(), (oy() + 810 * f).toInt(), (160 * f).toInt(), (140 * f).toInt())
        if (jetztMs() > kleksBis) kleksTimer.stop()
    }

    val aktuelleFarbe: Color get() = if (farbIndex < PALETTE.size) PALETTE[farbIndex].farbe else eigeneFarbe

    init {
        wiese.ladeStand()
        sprechen = Speicher.wert("sprechen") != "aus"
        geraeusche = Speicher.wert("geraeusche") != "aus"
        bewegungAn = Speicher.wert("bewegung") != "aus"
        tempo = (Speicher.wert("tempo")?.toIntOrNull() ?: 1).coerceIn(0, 2)
        Klang.an = geraeusche
        Sprecher.tempo = tempo
        if (Plattform.kannUpdate) Plattform.sucheUpdate { neu, _ -> updateNeu = neu; if (neu != null) host.neuZeichnen() }
    }

    /** Esc: Fenster über der Oberfläche schließen. */
    fun abbrechen() { overlay = 0; auswahl = -1; host.neuZeichnen() }

    /** Startet das Blinzeln und Wackeln der Figuren. */
    fun starteLeben() = lebenTimer.start()

    // ---- Wechsel zwischen Malen und Spielen ----------------------------------------

    fun betreteSpiele() {
        if (bild.maltGerade) { spruehTimer.stop(); bild.strichEnde() }
        stempelAktiv = false; handModus = 0; auswahl = -1
        modus = 1
        letzterTick = jetztMs()
        spielTimer.start()
        wiese.betreten()
    }

    fun verlasseSpiele() {
        modus = 0
        spielTimer.stop()
        sag("Malen", "Weiter geht's mit deinem Bild.")
    }

    // ---- Umrechnen zwischen Fenster und gezeichneter Oberfläche -------------

    private fun faktor() = max(0.05, min(host.breite / VB.toDouble(), host.hoehe / VH.toDouble()))

    // ---- Anordnung --------------------------------------------------------------
    // Klassisch (Rechner, Tablet): feste Oberfläche 1600 x 960. Breit (Handy im Querformat): dieselben
    // Bausteine, aber größer und rund um das Blatt verteilt, damit kleine Finger sie gut treffen.
    // Die breite Oberfläche reicht links und rechts über 0..1600 hinaus (randL..randR).

    var breit = false; private set
    private var bx0 = MX.toDouble()         // linke obere Ecke des Blatts in der Oberfläche
    private var by0 = MY.toDouble()
    private var bm = 1.0                    // so groß wird das Blatt gezeigt (1 = 1116 x 700)
    private var randL = 0.0
    private var randR = VB.toDouble()
    private var seitenMass = 1.0            // Größe der Seitenleisten in der breiten Anordnung

    private fun ordne() {
        breit = Plattform.finger && host.breite >= host.hoehe * 1.72
        if (!breit) { bx0 = MX.toDouble(); by0 = MY.toDouble(); bm = 1.0; randL = 0.0; randR = VB.toDouble(); return }
        val w = min(host.breite / faktor(), 2400.0)
        randL = (VB - w) / 2; randR = randL + w
        // Stifte 327 + Farben 279 + Vorlagen 294 breit; auf schmaleren Bildschirmen etwas kleiner
        seitenMass = ((w - 60 - 1173) / 900.0).coerceIn(0.75, 1.0)
        val platzB = w - 60 - 900 * seitenMass
        val platzH = VH - 48.0 - 2 * STREIFEN
        bm = min(platzB / BLATT_B, platzH / BLATT_H)
        bx0 = randL + 36 + 606 * seitenMass + (platzB - BLATT_B * bm) / 2
        by0 = 24.0 + STREIFEN + (platzH - BLATT_H * bm) / 2
    }

    // Ein Stück der Oberfläche verschoben und vergrößert zeichnen; Knöpfe darin wandern mit.
    private var teilAn = false
    private var teilX = 0.0; private var teilY = 0.0; private var teilMass = 1.0; private var teilQx = 0.0; private var teilQy = 0.0

    private inline fun teil(g: Graphics2D, x: Double, y: Double, mass: Double, quelleX: Double, quelleY: Double, male: () -> Unit) {
        val alt = g.transform
        g.translate(x, y); g.scale(mass, mass); g.translate(-quelleX, -quelleY)
        teilAn = true; teilX = x; teilY = y; teilMass = mass; teilQx = quelleX; teilQy = quelleY
        male()
        teilAn = false
        g.transform = alt
    }

    /** Merkt sich, wo ein Bedienteil gerade liegt (für Hinweise und den Probelauf). */
    private fun merke(name: String, x: Double, y: Double) {
        leistenOrte[name] = if (teilAn) Pair(teilX + (x - teilQx) * teilMass, teilY + (y - teilQy) * teilMass) else Pair(x, y)
    }

    /** Ein Punkt des Blatts (in Blattmaßen) als Punkt der Oberfläche. */
    fun blattX(bx: Double) = bx0 + bx * bm
    fun blattY(by: Double) = by0 + by * bm
    private fun ox() = (host.breite - VB * faktor()) / 2
    private fun oy() = 0.0          // oben bündig; ein zu hohes Fenster bleibt unten frei
    /** Rechnet einen Fensterpunkt in die gezeichnete Oberfläche um. */
    fun zuX(px: Double) = (px - ox()) / faktor()
    fun zuY(py: Double) = (py - oy()) / faktor()
    /** Und zurück: ein Punkt der Oberfläche als Fensterpunkt. */
    fun fensterX(x: Double) = ox() + x * faktor()
    fun fensterY(y: Double) = oy() + y * faktor()

    /** Das Blatt in Fensterpunkten, knapp nach innen gerundet. */
    private fun blattImFenster(): Rectangle {
        val f = faktor()
        val l = ceil(ox() + bx0 * f).toInt(); val o = ceil(oy() + by0 * f).toInt()
        val r = floor(ox() + (bx0 + BLATT_B * bm) * f).toInt(); val u = floor(oy() + (by0 + BLATT_H * bm) * f).toInt()
        return Rectangle(l, o, r - l, u - o)
    }

    /** Zeichnet nur einen Teil des Blatts neu (Angabe in Blattmaßen) – das hält das Malen flüssig. */
    private fun neuMalen(r: Rectangle2D? = null) {
        val blatt = blattImFenster()
        if (r == null) { host.neuZeichnen(blatt.x, blatt.y, blatt.width, blatt.height); return }
        val f = faktor()
        val teil = Rectangle(
            floor(ox() + (bx0 + r.x * bm) * f).toInt() - 2, floor(oy() + (by0 + r.y * bm) * f).toInt() - 2,
            ceil(r.width * bm * f).toInt() + 5, ceil(r.height * bm * f).toInt() + 5,
        ).intersection(blatt)
        if (!teil.isEmpty) host.neuZeichnen(teil.x, teil.y, teil.width, teil.height)
    }

    private fun neuMalen(bereiche: List<Rectangle2D>) { for (b in bereiche) neuMalen(b) }

    // ---- Sprechen ---------------------------------------------------------------

    fun sag(titel: String, text: String, farbe: Color = AKZENT, pause: Long = 0) {
        blaseTitel = titel; blaseText = text; blaseFarbe = farbe
        if (sprechen) {
            val t = if (titel.last() in ".!?") titel else "$titel."
            Sprecher.sag("$t $text", pause)
        }
        kleksBis = jetztMs() + 1500 + pause
        kleksTimer.start()
        host.neuZeichnen()
    }

    fun begruessen() = sag("Hallo!", "Ich bin Kleks. Such dir eine Farbe aus und mal los!")

    // ---- Maus -------------------------------------------------------------------

    private fun treffer(liste: List<Knopf>, x: Double, y: Double) = liste.lastOrNull { it.form.contains(x, y) }

    private fun imBlatt(x: Double, y: Double) = x >= bx0 && x < bx0 + BLATT_B * bm && y >= by0 && y < by0 + BLATT_H * bm

    /** Führt einen Knopf aus; hat er selbst keinen Ton gemacht, macht es "plop". */
    private fun druecke(k: Knopf) {
        val vorher = Klang.zaehler
        k.aktion()
        if (Klang.zaehler == vorher) Klang.plop()
    }

    /** Eingeblendete Fenster (Galerie, Einstellungen …) sind in der breiten Anordnung größer. */
    val fensterMass get() = if (breit) 1.28 else 1.0

    fun druck(x: Double, y: Double) {
        if (overlay != 0) {
            val fx = VB / 2 + (x - VB / 2) / fensterMass; val fy = VH / 2 + (y - VH / 2) / fensterMass
            val k = treffer(overlayKnoepfe, fx, fy)
            if (k != null) druecke(k) else if (!overlayFlaeche.contains(fx, fy)) overlay = 0
            host.neuZeichnen()
            return
        }
        val k = treffer(knoepfe, x, y)
        if (k != null) { druecke(k); host.neuZeichnen(); return }
        if (modus == 1) { wiese.druck(x, y); host.neuZeichnen(); return }
        if (!imBlatt(x, y)) return
        val bx = (x - bx0) / bm; val by = (y - by0) / bm
        if (stempelArt != 0) {
            stempelAktiv = true; sx = bx; sy = by; sgr = stempelGroesse()
        } else if (werkzeug == W_HAND) {
            handDruck(bx, by)
        } else if (werkzeug == W_FUELLEIMER) {
            if (bild.fuellen(bx, by, aktuelleFarbe)) { Klang.plop(); nachDemMalen() }
        } else {
            bild.strichStart(werkzeug, bx, by, aktuelleFarbe, DICKEN[dicke], muster, spiegel)
            if (werkzeug == 4) spruehTimer.start()
        }
        neuMalen()
    }

    fun zieh(x: Double, y: Double) {
        if (modus == 1) { wiese.zieh(x, y); host.neuZeichnen(); return }
        val bx = (x - bx0) / bm; val by = (y - by0) / bm
        mausX = bx; mausY = by
        if (stempelAktiv) {
            val d = hypot(bx - sx, by - sy)
            sgr = if (d > 14) max(60.0, d * 2.4) else stempelGroesse()
            neuMalen()
        } else if (handModus != 0) {
            handZieh(bx, by)
        } else if (bild.maltGerade) {
            neuMalen(bild.strichWeiter(bx, by))
        }
    }

    fun los() {
        if (modus == 1) { wiese.los(); host.neuZeichnen(); return }
        if (stempelAktiv) {
            stempelAktiv = false
            val f = bild.neueFigur(stempelArt, stempelNr, sx, sy, sgr, aktuelleFarbe)
            wackelt[f.id] = jetztMs()
            if (f.art == F_TIER) Klang.tier(f.nr) else Klang.glitzer()
            nachDemMalen()
        } else if (handModus != 0) {
            val f = bild.figur(auswahl)
            if (handModus == 1 && !gezogen && f != null) figurMeldetSich(f)
            handModus = 0
        } else if (bild.maltGerade) {
            spruehTimer.stop()
            bild.strichEnde()
            nachDemMalen()
        } else return
        neuMalen()
    }

    fun bewegt(x: Double, y: Double) {
        if (modus == 1) return
        val altX = mausX; val altY = mausY
        if (imBlatt(x, y) && overlay == 0) { mausX = (x - bx0) / bm; mausY = (y - by0) / bm } else { mausX = Double.NaN; mausY = Double.NaN }
        val r = ringRadius() + 6
        if (!altX.isNaN()) neuMalen(Rectangle2D.Double(altX - r, altY - r, r * 2, r * 2))
        if (!mausX.isNaN()) neuMalen(Rectangle2D.Double(mausX - r, mausY - r, r * 2, r * 2))
    }

    private fun nachDemMalen() {
        striche++
        if (striche % 14 == 0) sag("Toll!", LOB[Random.nextInt(LOB.size)])
    }

    private fun ringRadius(): Double {
        val d = DICKEN[dicke]
        return when (werkzeug) {
            1 -> d * 1.1; 2 -> d * 0.8; 3 -> d * 0.75; 4 -> d * 2.2 + 12; 5 -> d * 0.7
            W_RADIERER -> d * 1.2; W_MUSTER -> d * 0.9 + 7; else -> d / 2
        }
    }

    // ---- Hand: Figuren anfassen ---------------------------------------------------

    private fun handDruck(bx: Double, by: Double) {
        val gewaehlt = bild.figur(auswahl)
        if (gewaehlt != null) {
            val weg = gewaehlt.ecke(-36.0, -36.0)
            if (hypot(bx - weg.x, by - weg.y) < 24) {
                bild.entferneFigur(gewaehlt.id)
                auswahl = -1
                Klang.wusch()
                sag("Weg ist es!", "Mit Zurück kommt es wieder.")
                return
            }
            val dreh = gewaehlt.ecke(36.0, 36.0)
            if (hypot(bx - dreh.x, by - dreh.y) < 24) {
                handModus = 2; gezogen = false
                startWinkel = gewaehlt.winkel; startGroesse = gewaehlt.groesse
                startA = atan2(by - gewaehlt.y, bx - gewaehlt.x)
                startD = max(1.0, hypot(bx - gewaehlt.x, by - gewaehlt.y))
                return
            }
        }
        val i = bild.figurBei(bx, by, true)
        if (i >= 0) {
            val f = bild.figuren[i]
            auswahl = f.id; handModus = 1; gezogen = false
            startX = f.x; startY = f.y; druckX = bx; druckY = by
        } else auswahl = -1
    }

    private fun handZieh(bx: Double, by: Double) {
        val f = bild.figur(auswahl) ?: return
        if (handModus == 1) {
            if (!gezogen && hypot(bx - druckX, by - druckY) < 5) return
            if (!gezogen) { bild.vorAenderung(); bild.nachVorn(f.id); gezogen = true }
            bild.setzeFigur(f.mit(
                x = (startX + bx - druckX).coerceIn(0.0, BLATT_B.toDouble()),
                y = (startY + by - druckY).coerceIn(0.0, BLATT_H.toDouble())))
        } else {
            if (!gezogen) { bild.vorAenderung(); gezogen = true }
            val a = atan2(by - f.y, bx - f.x)
            val d = hypot(bx - f.x, by - f.y)
            bild.setzeFigur(f.mit(winkel = startWinkel + a - startA,
                groesse = (startGroesse * d / startD).coerceIn(50.0, 900.0)))
        }
        neuMalen()
    }

    /** Eine angetippte Figur wackelt, macht ihr Geräusch und Kleks sagt, wer sie ist. */
    private fun figurMeldetSich(f: Figur) {
        wackelt[f.id] = jetztMs()
        when (f.art) {
            F_TIER -> { Klang.tier(f.nr); sag(TIERE[f.nr].name, TIERE[f.nr].spruch, AKZENT, 650) }
            F_STICKER -> { Klang.glitzer(); sag(STICKER[f.nr].name, STICKER[f.nr].spruch) }
            else -> sag(FORMEN[f.nr].name, FORMEN[f.nr].spruch)
        }
    }

    // ---- Bewegungen: wackeln und blinzeln --------------------------------------------

    private fun regung(f: Figur): Regung? {
        if (!bewegungAn) return null
        val zu = f.id in augenZu
        val start = wackelt[f.id]
        if (start != null) {
            val t = (jetztMs() - start) / 900.0
            if (t < 1) return Regung(sin(t * 4 * kotlin.math.PI) * 0.16 * (1 - t), 1 + 0.10 * sin(t * kotlin.math.PI), zu)
        }
        return if (zu) Regung(0.0, 1.0, true) else null
    }

    private fun lebenTick() {
        if (!bewegungAn) return
        val jetzt = jetztMs()
        for (f in bild.figuren) {
            var neu = false
            val start = wackelt[f.id]
            if (start != null) { neu = true; if (jetzt - start > 950) wackelt.remove(f.id) }
            if (f.art == F_TIER) {
                val ab = blinzelAb.getOrPut(f.id) { jetzt + 1500 + Random.nextLong(4500) }
                val zu = jetzt >= ab && jetzt < ab + 170
                if (jetzt >= ab + 170) blinzelAb[f.id] = jetzt + 2000 + Random.nextLong(4500)
                if (zu != (f.id in augenZu)) { if (zu) augenZu.add(f.id) else augenZu.remove(f.id); neu = true }
            }
            if (neu) neuMalen(Rectangle2D.Double(f.x - f.groesse * 0.85, f.y - f.groesse * 0.85, f.groesse * 1.7, f.groesse * 1.7))
        }
    }

    // ---- Stempel ----------------------------------------------------------------

    private fun stempelGroesse() = when (stempelArt) { F_FORM -> 130.0; F_TIER -> 240.0; else -> 150.0 }

    // ---- Aktionen der Knöpfe ------------------------------------------------------

    private fun waehleWerkzeug(i: Int) {
        val schonGewaehlt = stempelArt == 0 && werkzeug == i
        werkzeug = i; stempelArt = 0
        if (i != W_HAND) auswahl = -1
        if (i == W_MUSTER) {
            if (schonGewaehlt) muster = (muster + 1) % MUSTER.size
            sag("Muster: " + MUSTER[muster].name, if (schonGewaehlt) MUSTER[muster].spruch else "Tipp noch mal für ein anderes Muster.")
        } else sag(WERKZEUGE[i].name, WERKZEUGE[i].spruch)
    }

    private fun waehleFarbe(i: Int) {
        farbIndex = i
        sag(PALETTE[i].name + "!", PALETTE[i].spruch, PALETTE[i].farbe)
    }

    private fun waehleDicke(i: Int) {
        dicke = i
        sag(DICKEN_NAMEN[i], "So dick malt dein Stift jetzt.")
    }

    private fun schalteSpiegel() {
        spiegel = (spiegel + 1) % SPIEGEL.size
        if (spiegel != 0) Klang.glitzer()
        sag(SPIEGEL[spiegel].name, SPIEGEL[spiegel].spruch)
    }

    private fun waehleReiter(i: Int) {
        // Noch einmal auf „Sticker“ tippen blättert zu den Belohnungs-Stickern und zurück.
        stickerSeite = if (i == 3 && reiter == 3) 1 - stickerSeite else 0
        reiter = i
        if (i == 3 && stickerSeite == 1) { sag("Belohnungen", "Diese Sticker gewinnst du beim Spielen."); return }
        val s = listOf("Such dir eine Form aus.", "Welches Tier malst du an?", "Wo soll dein Bild spielen?",
            "Kleb etwas in dein Bild. Tipp noch mal für die Belohnungen.")
        sag(listOf("Formen", "Tiere", "Welten", "Sticker")[i], s[i])
    }

    private fun waehleVorlage(i: Int) {
        auswahl = -1
        when (reiter) {
            0 -> { stempelArt = F_FORM; stempelNr = i; sag(FORMEN[i].name, FORMEN[i].spruch) }
            1 -> { stempelArt = F_TIER; stempelNr = i; Klang.tier(i); sag(TIERE[i].name, TIERE[i].spruch, AKZENT, 650) }
            2 -> { bild.setzeWelt(i); Klang.wusch(); sag(WELTEN[i].name, WELTEN[i].spruch) }
            3 -> { stempelArt = F_STICKER; stempelNr = i; sag(STICKER[i].name, STICKER[i].spruch) }
        }
    }

    /** Legt ein Bild in „Meine Bilder“ ab. */
    fun speichereBild(b: BufferedImage, vorsilbe: String = "Bild"): Boolean = Speicher.speichere(b, vorsilbe)

    private fun speichereDatei(): Boolean = speichereBild(bild.flach()).also { if (it) bild.geaendert = false }

    /** Von der Spielewiese zum Ausmalen: hebt das alte Bild auf und beginnt ein weißes Blatt mit Umrissen. */
    fun ausmalen(zeichner: (Graphics2D) -> Unit) {
        if (bild.geaendert) speichereDatei()
        bild.leeren()
        if (bild.welt != 0) bild.setzeWelt(0)
        bild.maleAufPapier(zeichner)
        modus = 0
        spielTimer.stop()
        werkzeug = W_FUELLEIMER; stempelArt = 0; auswahl = -1
        sag("Ausmalen", "Mit dem Fülleimer wird dein Bild bunt.")
    }

    fun speichern() {
        if (speichereDatei()) {
            Klang.ding()
            sag("Gespeichert!", "Dein Bild liegt jetzt bei Meine Bilder.")
        } else sag("Oh nein!", "Das Speichern hat nicht geklappt.")
    }

    fun neuesBlatt() {
        val aufgehoben = bild.geaendert && speichereDatei()
        bild.leeren()
        bild.geaendert = false
        auswahl = -1
        Klang.wusch()
        sag("Neues Blatt!", if (aufgehoben) "Dein altes Bild habe ich aufgehoben." else "Was malst du jetzt?")
    }

    fun zurueck() {
        if (bild.rueckgaengig()) sag("Zurück!", "Einen Schritt zurück.")
        else sag("Zurück", "Hier gibt es nichts mehr zum Zurücknehmen.")
    }

    fun vor() {
        if (bild.wiederholen()) sag("Vor!", "Da ist es wieder.")
        else sag("Vor", "Weiter vor geht es nicht.")
    }

    private fun oeffneGalerie() {
        galerie = Speicher.bilder()
        seite = 0
        overlay = 1
        sag("Meine Bilder", if (galerie.isEmpty()) "Hier ist noch nichts. Mal doch ein Bild!" else "Tipp auf ein Bild, um weiterzumalen.")
    }

    private fun ladeBild(eintrag: BildEintrag) {
        Speicher.lade(eintrag) { geladen ->
            if (geladen == null) sag("Oh nein!", "Das Bild lässt sich nicht öffnen.")
            else {
                if (bild.geaendert) speichereDatei()
                bild.laden(geladen)
                overlay = 0; auswahl = -1
                sag("Da ist es wieder!", "Mal einfach weiter.")
            }
        }
    }

    /** Öffnet das Druckfenster mit der Vorschau. */
    fun drucken() {
        if (bild.maltGerade) { spruehTimer.stop(); bild.strichEnde() }
        auswahl = -1
        if (!druckLaeuft) druckStand = ""
        druckBild = bild.flach()
        neueVorschau()
        overlay = 5
        sag("Drucken", "Wie groß soll dein Bild werden?")
    }

    private fun neueVorschau() {
        val b = druckBild ?: return
        bon = bonBild(b, druckGross)
        bonAnsicht = bonVorschau(bon!!)
    }

    private fun druckeBon() {
        val daten = bonDaten(bon ?: return)
        if (druckLaeuft) return
        druckLaeuft = true; druckFehler = false
        druckStand = "Verbinde mit dem Drucker …"
        Plattform.druckeBon(daten) { stand, fehler, fertig ->
            druckStand = stand; druckFehler = fehler
            if (fertig) {
                druckLaeuft = false
                if (!fehler) { Klang.ding(); sag("Fertig!", "Dein Bild kommt aus dem Drucker.") }
            }
            host.neuZeichnen()
        }
    }

    /** Der Knopf in der oberen Leiste schaltet Sprache und Geräusche gemeinsam. */
    private fun schalteSprechen() {
        val an = !(sprechen || geraeusche)
        setzeSprechen(an); setzeGeraeusche(an)
        if (an) sag("Ich bin wieder da!", "Jetzt kannst du mich hören.")
        else { blaseTitel = "Psst!"; blaseText = "Ich bin jetzt ganz leise."; blaseFarbe = AKZENT }
    }

    private fun setzeSprechen(an: Boolean) {
        sprechen = an
        Speicher.setzeWert("sprechen", if (an) "an" else "aus")
        if (!an) Sprecher.sag("")
    }

    private fun setzeGeraeusche(an: Boolean) {
        geraeusche = an; Klang.an = an
        Speicher.setzeWert("geraeusche", if (an) "an" else "aus")
    }

    private fun oeffneEltern() {
        frageA = Random.nextInt(6, 10); frageB = Random.nextInt(6, 10)
        val richtig = frageA + frageB
        antworten = listOf(richtig, richtig - 2, richtig + 3).shuffled()
        overlay = 3
    }

    private fun malaufgabe() = sag("Eine Idee!", AUFGABEN[Random.nextInt(AUFGABEN.size)])

    /** Wenn die App in den Hintergrund geht (Handy): ein ungespeichertes Bild aufheben. */
    fun sichereBeiPause() {
        if (bild.maltGerade) { spruehTimer.stop(); bild.strichEnde() }
        if (bild.geaendert) speichereDatei()
    }

    fun vollbild() = Plattform.vollbild()

    fun beenden() {
        if (bild.geaendert) speichereDatei()
        Sprecher.stop()
        Plattform.beenden()
    }

    // ---- Zeichnen ---------------------------------------------------------------

    /** Zeichnet die Oberfläche; [ausschnitt] ist der Teil des Fensters, der neu gebraucht wird (null = alles). */
    fun zeichne(g2: Graphics2D, ausschnitt: Rectangle?) {
        schoen(g2)
        ordne()
        // Wird nur ein Stück des Blatts neu gezeichnet, bleibt der Rest der Oberfläche stehen.
        val nurBlatt = modus == 0 && overlay == 0 && ausschnitt != null && blattImFenster().contains(ausschnitt)
        if (!nurBlatt) { g2.color = PAPIER; g2.fillRect(0, 0, host.breite, host.hoehe) }
        g2.translate(ox(), oy())
        g2.scale(faktor(), faktor())
        if (modus == 1) {
            knoepfe.clear()
            obereLeiste(g2)
            wiese.male(g2)
            malfreund(g2)
            if (breit) randKnoepfe(g2)
        } else if (!nurBlatt) {
            knoepfe.clear()
            if (breit) maleBreit(g2)
            else {
                obereLeiste(g2)
                werkzeugLeiste(g2)
                vorlagen(g2)
                farbpalette(g2)
                malfreund(g2)
                g2.karte(MX, MY, BLATT_B, BLATT_H, 26)
            }
        }
        if (modus == 0) blatt(g2)
        if (overlay != 0) {
            overlayKnoepfe.clear()
            val lage = g2.transform
            if (breit) { g2.translate(VB / 2.0, VH / 2.0); g2.scale(fensterMass, fensterMass); g2.translate(-VB / 2.0, -VH / 2.0) }
            maleOverlay(g2)
            g2.transform = lage
        }
    }

    /** Meldet einen Knopf an; wird beim Zeichnen aufgerufen (auch von der Spielewiese). */
    fun knopf(form: Shape, aktion: () -> Unit) {
        if (!teilAn) { knoepfe.add(Knopf(form, aktion)); return }
        val lage = AffineTransform.getTranslateInstance(teilX, teilY)
        lage.scale(teilMass, teilMass); lage.translate(-teilQx, -teilQy)
        knoepfe.add(Knopf(lage.createTransformedShape(form), aktion))
    }
    private fun rund(cx: Double, cy: Double, r: Double) = Ellipse2D.Double(cx - r, cy - r, r * 2, r * 2)

    private fun leistenKnopf(g: Graphics2D, x: Double, nr: Int, name: String, grund: Color = WEISS, aktion: () -> Unit): Double {
        val b = g.textBreite(name, 16) + 62.0
        g.kasten(x, 19.0, b, 50, 25, c(0x1B1440, 40))
        g.kasten(x, 16.0, b, 50, 25, grund)
        g.leistenBild(nr, x + 26, 41.0, c(0x4A3F8C))
        g.text(name, x + 48, 47, 16, c(0x3A2F78))
        knopf(RoundRectangle2D.Double(x, 14.0, b, 54.0, 50.0, 50.0), aktion)
        leistenOrte[name] = Pair(x + b / 2, 41.0)
        return b
    }

    private fun obereLeiste(g: Graphics2D) = with(g) {
        paint = GradientPaint(0f, 0f, c(0x6C4DF2), VB.toFloat(), 0f, c(0x18B6D9))
        fill(Rectangle2D.Double(-4000.0, -4000.0, 8000.0 + VB, 4084.0))
        logo(40.0, 45.0)
        text("Farbenfreunde", 86, 53, 28, WEISS)

        leistenOrte.clear()
        var x = 330.0
        if (modus == 0) {
            x += leistenKnopf(g, x, 0, "Neu") { neuesBlatt() } + 10
            x += leistenKnopf(g, x, 1, "Meine Bilder") { oeffneGalerie() } + 10
            x += leistenKnopf(g, x, 2, "Speichern") { speichern() } + 10
            x += leistenKnopf(g, x, 3, "Zurück") { zurueck() } + 10
            x += leistenKnopf(g, x, 4, "Vor") { vor() } + 10
            if (Plattform.kannDrucken) x += leistenKnopf(g, x, 5, "Drucken") { drucken() } + 10
            leistenKnopf(g, x, 9, "Spiele", c(0xFFD23F)) { betreteSpiele() }
        } else {
            x += leistenKnopf(g, x, 10, "Malen", c(0xFFD23F)) { verlasseSpiele() } + 26
            text("Spielewiese", x, 52, 26, WEISS)
        }

        val eltern = textBreite("Eltern", 16) + 62.0
        leistenKnopf(g, VB - 16 - eltern, 7, "Eltern", c(0xEDE7FF)) { oeffneEltern() }
        if (updateNeu != null) kreis(VB - 30, 22, 9, c(0xFF5A5F), WEISS, 2.5f)        // Punkt: ein Update ist da
        val laut = sprechen || geraeusche
        val name = if (laut) "Ton: an" else "Ton: aus"
        val breite = textBreite(name, 16) + 62.0
        leistenKnopf(g, VB - 16 - eltern - 12 - breite, if (laut) 6 else 8, name,
            if (laut) c(0xFFF3B8) else c(0xE4E1EC)) { schalteSprechen() }
    }

    private fun werkzeugLeiste(g: Graphics2D) = with(g) {
        karte(16, 100, 200, 840)
        text("Stifte", 116, 134, 20, TINTE, true, MITTE)
        werkzeuge(g)
        linie(36, 722, 196, 722, c(0xEFE4CF), 3f)
        text("Strichdicke", 116, 750, 15, TINTE, true, MITTE)
        dicken(g)
        // Schalter: Spiegel aus – Spiegel – Kaleidoskop
        val an = spiegel != 0
        kasten(30, 849, 172, 52, 26, c(0x1B1440, 30))
        kasten(30, 846, 172, 52, 26, if (an) c(0xFFF3B8) else c(0xF1ECE0), if (an) AKZENT else null, 3f)
        spiegelBild(spiegel, 60.0, 872.0, c(0x4A3F8C))
        text(listOf("Spiegel: aus", "Spiegel: an", "Kaleidoskop")[spiegel], 82, 878, 15, c(0x3A2F78), true, LINKS, 112)
        knopf(RoundRectangle2D.Double(30.0, 844.0, 172.0, 56.0, 52.0, 52.0)) { schalteSpiegel() }
        merke("spiegel", 116.0, 872.0)
    }

    private fun werkzeuge(g: Graphics2D) = with(g) {
        for (i in WERKZEUG_REIHE) {
            val (cx, cy) = werkzeugOrt(i)
            val gewaehlt = stempelArt == 0 && i == werkzeug
            if (gewaehlt) kreis(cx, cy, 40, c(0x6C4DF2, 46))
            kreis(cx, cy, 33, WERKZEUG_GRUND[i], if (gewaehlt) AKZENT else null, 4f)
            werkzeugBild(i, cx, cy, 1.15, muster)
            text(WERKZEUGE[i].name, cx, cy + 51, 12, if (gewaehlt) AKZENT else TINTE, true, MITTE, 90)
            knopf(Rectangle2D.Double(cx - 46, cy - 38, 92.0, 94.0)) { waehleWerkzeug(i) }
            merke("w$i", cx, cy)
        }
    }

    private fun dicken(g: Graphics2D) = with(g) {
        val radien = listOf(5.0, 9.0, 14.0, 19.0)
        for (i in radien.indices) {
            val (cx, cy) = dickeOrt(i)
            if (i == dicke) kreis(cx, cy, radien[i] + 8, null, AKZENT, 3f)
            kreis(cx, cy, radien[i], if (aktuelleFarbe.rgb == WEISS.rgb) c(0xDDDDDD) else aktuelleFarbe)
            knopf(rund(cx, cy, max(19.0, radien[i] + 8))) { waehleDicke(i) }
            merke("d$i", cx, cy)
        }
    }

    private fun weltBild(i: Int): BufferedImage {
        weltDaumen[i]?.let { return it }
        val b = BufferedImage(252, 158, BufferedImage.TYPE_INT_RGB)
        val g = b.createGraphics()
        schoen(g)
        g.scale(252.0 / BLATT_B, 158.0 / BLATT_H)
        g.welt(i)
        g.dispose()
        weltDaumen[i] = b
        return b
    }

    private fun vorlagen(g: Graphics2D) = with(g) {
        karte(1364, 100, 220, 700)
        val namen = listOf("Formen", "Tiere", "Welten", "Sticker")
        val grund = listOf(c(0xFFE0DE), c(0xFFE9B8), c(0xDFF5D8), c(0xFFE0EF))
        for (i in namen.indices) {
            val cx = reiterOrt(i).first
            val gewaehlt = i == reiter
            if (gewaehlt) kasten(cx - 26, 108, 52, 82, 14, c(0x6C4DF2, 34))
            kreis(cx, 136, 20, grund[i], if (gewaehlt) AKZENT else null, 3f)
            lokal(cx, 136) {
                when (i) {
                    0 -> { form(pfad(-11, 9, -3, -9, 5, 9), c(0xFF7043), TINTE, 1.6f); kreis(6, 3, 6.5, c(0x42A5F5), TINTE, 1.6f) }
                    1 -> { oval(0, 5, 7.5, 6, TINTE); kreis(-9, -3, 3.2, TINTE); kreis(-3.2, -9, 3.2, TINTE)
                           kreis(3.2, -9, 3.2, TINTE); kreis(9, -3, 3.2, TINTE) }
                    2 -> { form(pfad(-13, 9, -4, -6, 3, 3, 6, -1, 13, 9), c(0x66BB6A), TINTE, 1.6f); kreis(8, -8, 3.6, c(0xFFC107), TINTE, 1.2f) }
                    3 -> form(stern(0.0, 0.0, 12.0, 5.2), c(0xFFC107), TINTE, 1.6f)
                }
            }
            text(namen[i], cx, if (i == 3 && gewaehlt) 176 else 180, 12, if (gewaehlt) AKZENT else TINTE, true, MITTE, 52)
            if (i == 3 && gewaehlt) for (seite in 0..1)                // zwei Punkte: Seite 1 und 2
                kreis(cx - 5 + seite * 10, 184.5, 2.6, if (seite == stickerSeite) AKZENT else c(0xC9C2E8))
            knopf(Rectangle2D.Double(cx - 27, 106.0, 54.0, 86.0)) { waehleReiter(i) }
            merke("r$i", cx, 136.0)
        }

        val liste = listOf(FORMEN, TIERE, WELTEN, STICKER)[reiter]
        val versatz = if (reiter == 3) stickerSeite * 8 else 0
        for (platz in 0 until 8) {
            val i = platz + versatz
            val frei = reiter != 3 || wiese.freigeschaltet(i)
            val (mx, my) = vorlageOrt(platz)
            val kx = mx - 48; val ky = my - 60
            val gewaehlt = when (reiter) {
                0 -> stempelArt == F_FORM && stempelNr == i
                1 -> stempelArt == F_TIER && stempelNr == i
                2 -> bild.welt == i
                else -> stempelArt == F_STICKER && stempelNr == i
            }
            kasten(kx, ky, 96, 136, 16, if (gewaehlt) c(0xEFEAFF) else c(0xFFF9EE), if (gewaehlt) AKZENT else c(0xF0E2C8), if (gewaehlt) 4f else 2f)
            when (reiter) {
                0 -> {
                    val t = AffineTransform.getTranslateInstance(kx + 48, ky + 56)
                    t.scale(32.0, 32.0)
                    form(t.createTransformedShape(formUmriss(i)), aktuelleFarbe, TINTE, 2.4f)
                }
                1 -> tier(i, kx + 48, ky + 56, 1.05)
                2 -> {
                    val alt = clip
                    clip(RoundRectangle2D.Double(kx + 8, ky + 26, 80.0, 60.0, 16.0, 16.0))
                    drawImage(weltBild(i), (kx + 4).toInt(), (ky + 24).toInt(), 88, 64, null)
                    clip = alt
                    kasten(kx + 8, ky + 26, 80, 60, 8, null, TINTE, 2f)
                }
                3 -> if (frei) sticker(i, kx + 48, ky + 56, 1.15) else {
                    val vorher = composite                          // noch nicht gewonnen: blass, mit Stern
                    composite = AlphaComposite.SrcOver.derive(0.22f)
                    sticker(i, kx + 48, ky + 50, 1.05)
                    composite = vorher
                    form(stern(kx + 34.0, ky + 100.0, 11.0, 4.8), c(0xFFC107), TINTE, 1.6f)
                    text(BELOHNUNG_AB[i - 8].toString(), kx + 50, ky + 107, 18, TINTE)
                }
            }
            if (frei) text(liste[i].name, kx + 48, ky + 122, 13, TINTE, true, MITTE, 86)
            merke("v$platz", mx, my)
            knopf(RoundRectangle2D.Double(kx, ky, 96.0, 136.0, 32.0, 32.0)) {
                if (frei) waehleVorlage(i)
                else {
                    val fehlen = BELOHNUNG_AB[i - 8] - wiese.sterne
                    sag(STICKER[i].name, "Noch $fehlen ${if (fehlen == 1) "Stern" else "Sterne"}! Spiel ein Spiel auf der Spielewiese.")
                }
            }
        }
    }

    private fun farbpalette(g: Graphics2D) = with(g) {
        karte(232, 816, 768, 124)
        farben(g)
    }

    /** Wo der Farbtopf Nr. i liegt: klassisch in einer Reihe, breit in zwei Spalten. */
    private fun farbPunkt(i: Int): Pair<Double, Double> =
        if (!breit) Pair(farbOrt(i).first, 878.0)
        else Pair(38.0 + (i % 2) * 72, 36.0 + (i / 2) * (424.0 / ((PALETTE.size + 2) / 2 - 1)))

    private fun farben(g: Graphics2D) = with(g) {
        for ((i, f) in PALETTE.withIndex()) {
            val (cx, cy) = farbPunkt(i)
            if (i == farbIndex) { kreis(cx, cy, 35, WEISS, AKZENT, 4f); kreis(cx, cy, 27, f.farbe) }
            else kreis(cx, cy, 23, f.farbe, c(0x000000, 30), 2f)
            knopf(rund(cx, cy, if (breit) 35.0 else 30.0)) { waehleFarbe(i) }
            merke("f$i", cx, cy)
        }
        val (mx, my) = farbPunkt(PALETTE.size)
        val eigene = farbIndex == PALETTE.size
        if (eigene) kreis(mx, my, 35, WEISS, AKZENT, 4f)
        val r = if (eigene) 27.0 else 23.0
        for ((i, farbe) in REGENBOGEN.withIndex()) {
            paint = farbe
            fill(Arc2D.Double(mx - r, my - r, r * 2, r * 2, 90.0 - i * 60, -60.0, Arc2D.PIE))
        }
        if (eigene) kreis(mx, my, 15, eigeneFarbe, WEISS, 3f)
        else {
            kreis(mx, my, 11, WEISS)
            linie(mx - 5, my, mx + 5, my, TINTE, 3f); linie(mx, my - 5, mx, my + 5, TINTE, 3f)
        }
        knopf(rund(mx, my, if (breit) 35.0 else 30.0)) {
            overlay = 2
            sag("Farben mischen", "Such dir deine eigene Farbe aus.")
        }
        merke("f${PALETTE.size}", mx, my)
    }

    // ---- Breite Anordnung (Handy) ---------------------------------------------------

    private fun maleBreit(g: Graphics2D) = with(g) {
        leistenOrte.clear()
        val q = seitenMass
        val blattB = BLATT_B * bm
        val oben = 12 + 468 * (1 - q)
        karte(randL + 12, oben, 327 * q, 936 * q)
        teil(g, randL + 12, oben, 1.636 * q, 16.0, 138.0) { werkzeuge(g) }
        val fx = randL + 24 + 327 * q
        karte(fx, oben, 279 * q, 936 * q)
        teil(g, fx, oben, 1.887 * q, 0.0, 0.0) { farben(g) }
        teil(g, randR - 12 - 294 * q, oben, 1.337 * q, 1364.0, 100.0) { vorlagen(g) }
        malfreundBreit(g, bx0, 12.0, blattB)
        leisteBreit(g, bx0, VH - 12.0 - STREIFEN, blattB)
        karte(bx0, by0, blattB, BLATT_H * bm, 26)
    }

    /** Runder Knopf nur mit Bild – für die breite Anordnung. */
    private fun rundKnopf(g: Graphics2D, cx: Double, cy: Double, r: Double, nr: Int, name: String, grund: Color, aktion: () -> Unit) {
        g.kreis(cx, cy + 3, r, c(0x1B1440, 40))
        g.kreis(cx, cy, r, grund, c(0xE6DCC8), 2f)
        g.lokal(cx, cy, 0.0, r / 21.0) { g.leistenBild(nr, 0.0, 0.0, c(0x4A3F8C)) }
        knopf(rund(cx, cy, r + 4), aktion)
        merke(name, cx, cy)
    }

    /** Kleks mit Sprechblase als schmaler Streifen über dem Blatt. */
    private fun malfreundBreit(g: Graphics2D, x: Double, y: Double, b: Double) = with(g) {
        karte(x, y, b, STREIFEN, 22, c(0xFFF1C9))
        val rest = kleksBis - jetztMs()
        val spricht = bewegungAn && rest > 0
        val huepf = if (spricht) -4 * kotlin.math.abs(sin(rest / 110.0)) else 0.0
        kleks(x + 58, y + 52 + huepf, spricht && (rest / 160) % 2 == 0L, 0.78)
        knopf(rund(x + 58, y + 50.0, 50.0)) { malaufgabe() }
        sprechblase(x + 124, y + 12, b - 138, 76, pfad(x + 128, y + 36, x + 104, y + 50, x + 128, y + 64))
        val titelFarbe = if (blaseFarbe.rgb == WEISS.rgb) TINTE else blaseFarbe
        val platz = (b - 190).toInt()
        val titelB = textBreite(blaseTitel, 30)
        if (titelB + 18 + textBreite(blaseText, 24, false) <= platz) {
            text(blaseTitel, x + 150, y + 61, 30, titelFarbe, true, LINKS, platz)
            text(blaseText, x + 150 + titelB + 18, y + 60, 24, TINTE, false, LINKS, platz)
        } else {
            text(blaseTitel, x + 150, y + 45, 25, titelFarbe, true, LINKS, platz)
            text(blaseText, x + 150, y + 73, 22, TINTE, false, LINKS, platz)
        }
    }

    /** Streifen unter dem Blatt: Strichdicke, Spiegel und die Knöpfe, die sonst oben in der Leiste liegen. */
    private fun leisteBreit(g: Graphics2D, x: Double, y: Double, b: Double) = with(g) {
        karte(x, y, b, STREIFEN)
        val m = b / (if (Plattform.kannDrucken) 1196.0 else 1166.0)
        val cy = y + STREIFEN / 2
        teil(g, x + 16 * m, cy - 27 * 1.45 * m, 1.45 * m, 31.0, 767.0) { dicken(g) }
        var cx = x + (16 + 261 + 20 + 42) * m
        val an = spiegel != 0
        kreis(cx, cy + 3, 42 * m, c(0x1B1440, 40))
        kreis(cx, cy, 42 * m, if (an) c(0xFFF3B8) else c(0xF1ECE0), if (an) AKZENT else c(0xE6DCC8), if (an) 4f else 2f)
        lokal(cx, cy, 0.0, 1.7 * m) { spiegelBild(spiegel, 0.0, 0.0, c(0x4A3F8C)) }
        knopf(rund(cx, cy, 46 * m)) { schalteSpiegel() }
        merke("spiegel", cx, cy)
        cx += 68 * m
        linie(cx, y + 20, cx, y + STREIFEN - 20, c(0xEFE4CF), 3f)
        cx += 62 * m
        val r = (if (Plattform.kannDrucken) 38 else 40) * m; val schritt = (if (Plattform.kannDrucken) 84 else 91) * m
        rundKnopf(g, cx, cy, r, 3, "Zurück", WEISS) { zurueck() }; cx += schritt
        rundKnopf(g, cx, cy, r, 4, "Vor", WEISS) { vor() }; cx += schritt
        rundKnopf(g, cx, cy, r, 0, "Neu", WEISS) { neuesBlatt() }; cx += schritt
        rundKnopf(g, cx, cy, r, 2, "Speichern", WEISS) { speichern() }; cx += schritt
        rundKnopf(g, cx, cy, r, 1, "Meine Bilder", WEISS) { oeffneGalerie() }; cx += schritt
        if (Plattform.kannDrucken) { rundKnopf(g, cx, cy, r, 5, "Drucken", WEISS) { drucken() }; cx += schritt }
        rundKnopf(g, cx, cy, r, 9, "Spiele", c(0xFFD23F)) { betreteSpiele() }; cx += schritt
        val laut = sprechen || geraeusche
        rundKnopf(g, cx, cy, r, if (laut) 6 else 8, "Ton", if (laut) c(0xFFF3B8) else c(0xE4E1EC)) { schalteSprechen() }; cx += schritt
        rundKnopf(g, cx, cy, r, 7, "Eltern", c(0xEDE7FF)) { oeffneEltern() }
        if (updateNeu != null) kreis(cx + r * 0.72, cy - r * 0.72, 10, c(0xFF5A5F), WEISS, 2.5f)
    }

    /** Auf der Spielewiese (breit): große Knöpfe in den freien Rändern links und rechts. */
    private fun randKnoepfe(g: Graphics2D) {
        val frei = -randL
        if (frei < 150) return
        val r = min(62.0, frei / 2 - 22)
        rundKnopf(g, randL + frei / 2, 300.0, r, 10, "Malen", c(0xFFD23F)) { verlasseSpiele() }
        if (wiese.aktiv != null) rundKnopf(g, randL + frei / 2, 300.0 + r * 2 + 40, r, 9, "Spielewiese", WEISS) { wiese.betreten() }
        val laut = sprechen || geraeusche
        rundKnopf(g, randR - frei / 2, 300.0, r, if (laut) 6 else 8, "Ton", if (laut) c(0xFFF3B8) else c(0xE4E1EC)) { schalteSprechen() }
        rundKnopf(g, randR - frei / 2, 300.0 + r * 2 + 40, r, 7, "Eltern", c(0xEDE7FF)) { oeffneEltern() }
    }

    private fun malfreund(g: Graphics2D) = with(g) {
        karte(1016, 816, 568, 124, 22, c(0xFFF1C9))
        sprechblase(1038, 834, 398, 88, pfad(1432, 862, 1466, 880, 1432, 896))
        kreis(1078, 878, 24, c(0xFFF3B8))
        leistenBild(if (sprechen || geraeusche) 6 else 8, 1078.0, 878.0, c(0x4A3F8C))
        val titelFarbe = if (blaseFarbe.rgb == WEISS.rgb) TINTE else blaseFarbe
        if (textBreite(blaseText, 16, false) <= 306) {
            text(blaseTitel, 1116, 872, 24, titelFarbe, true, LINKS, 306)
            text(blaseText, 1116, 899, 16, TINTE, false, LINKS, 306)
        } else {
            // langer Satz: auf zwei Zeilen verteilen, getrennt am Leerzeichen nahe der Mitte
            val mitte = blaseText.length / 2
            val trenn = blaseText.indices.filter { blaseText[it] == ' ' }.minByOrNull { kotlin.math.abs(it - mitte) } ?: mitte
            text(blaseTitel, 1116, 864, 21, titelFarbe, true, LINKS, 306)
            text(blaseText.substring(0, trenn), 1116, 886, 15, TINTE, false, LINKS, 306)
            text(blaseText.substring(trenn).trim(), 1116, 906, 15, TINTE, false, LINKS, 306)
        }

        val rest = kleksBis - jetztMs()
        val spricht = bewegungAn && rest > 0
        val huepf = if (spricht) -6 * kotlin.math.abs(sin(rest / 110.0)) else 0.0
        kleks(1522, 878 + huepf, spricht && (rest / 160) % 2 == 0L)
        knopf(rund(1522.0, 878.0, 54.0)) { if (modus == 1) wiese.hilfe() else malaufgabe() }
    }

    private fun blatt(g: Graphics2D) {
        val alt = g.clip
        val lage = g.transform
        g.translate(bx0, by0); g.scale(bm, bm)            // ab hier in Blattmaßen
        g.clip(RoundRectangle2D.Double(0.0, 0.0, BLATT_B.toDouble(), BLATT_H.toDouble(), 52.0 / bm, 52.0 / bm))
        bild.zeichne(g, 0, 0, BLATT_B, BLATT_H) { regung(it) }

        // Hilfslinien für Spiegel und Kaleidoskop (werden nicht mitgespeichert)
        if (spiegel != 0) {
            val cx = BLATT_B / 2.0; val cy = BLATT_H / 2.0
            g.stroke = BasicStroke(3f, BasicStroke.CAP_ROUND, BasicStroke.JOIN_ROUND, 10f, floatArrayOf(4f, 12f), 0f)
            for (halb in listOf(c(0xFFFFFF, 200) to 1.0, c(0x6C4DF2, 150) to 0.0)) {
                g.color = halb.first
                val v = halb.second
                if (spiegel == 1) g.draw(Line2D.Double(cx + v, 0.0, cx + v, BLATT_H.toDouble()))
                else for (k in 0 until 6) {
                    val a = k * kotlin.math.PI / 6
                    g.draw(Line2D.Double(cx - 900 * cos(a) + v, cy - 900 * sin(a), cx + 900 * cos(a) + v, cy + 900 * sin(a)))
                }
            }
        }

        val gewaehlt = if (werkzeug == W_HAND && stempelArt == 0) bild.figur(auswahl) else null
        if (stempelAktiv) {
            val vorschau = Figur(0, stempelArt, stempelNr, sx, sy, sgr, 0.0, aktuelleFarbe, null)
            g.lokal(0, 0) { bild.maleFigur(g, vorschau, null) }
        } else if (gewaehlt != null) {
            g.lokal(0, 0) {
                val rahmen = gewaehlt.lage().createTransformedShape(RoundRectangle2D.Double(-36.0, -36.0, 72.0, 72.0, 12.0, 12.0))
                g.color = WEISS; g.stroke = strich(5.5f); g.draw(rahmen)
                g.color = AKZENT
                g.stroke = BasicStroke(2.6f, BasicStroke.CAP_ROUND, BasicStroke.JOIN_ROUND, 10f, floatArrayOf(9f, 8f), 0f)
                g.draw(rahmen)
                val weg = gewaehlt.ecke(-36.0, -36.0)                       // Knopf: weg damit
                g.kreis(weg.x, weg.y, 17, c(0xFF5A5F), WEISS, 3f)
                g.linie(weg.x - 6, weg.y - 6, weg.x + 6, weg.y + 6, WEISS, 3.5f)
                g.linie(weg.x + 6, weg.y - 6, weg.x - 6, weg.y + 6, WEISS, 3.5f)
                val dreh = gewaehlt.ecke(36.0, 36.0)                        // Griff: drehen und vergrößern
                g.kreis(dreh.x, dreh.y, 17, AKZENT, WEISS, 3f)
                g.color = WEISS; g.stroke = strich(2.8f)
                g.draw(Arc2D.Double(dreh.x - 8, dreh.y - 8, 16.0, 16.0, 30.0, 250.0, Arc2D.OPEN))
                g.form(pfad(dreh.x + 3, dreh.y - 9, dreh.x + 11, dreh.y - 6, dreh.x + 5, dreh.y), WEISS, null)
            }
        } else if (!mausX.isNaN() && !Plattform.finger && stempelArt == 0 && werkzeug != W_FUELLEIMER && werkzeug != W_HAND && overlay == 0) {
            val r = ringRadius()
            g.kreis(mausX, mausY, r, null, WEISS, 3.2f)
            g.kreis(mausX, mausY, r, null, TINTE, 1.3f)
        }
        g.transform = lage
        g.clip = alt
    }

    // ---- Fenster über der Oberfläche: Galerie, Farbmischer, Eltern -----------------

    private fun oKnopf(form: Shape, aktion: () -> Unit) { overlayKnoepfe.add(Knopf(form, aktion)) }

    /** Zeichnet ein mittiges Fenster mit Titel und Schließen-Knopf; gibt die linke obere Ecke zurück. */
    private fun rahmen(g: Graphics2D, b: Double, h: Double, titel: String): Pair<Double, Double> {
        val x = (VB - b) / 2; val y = (VH - h) / 2
        overlayFlaeche = Rectangle2D.Double(x, y, b, h)
        g.karte(x, y, b, h, 30, PAPIER)
        g.text(titel, x + 40, y + 62, 30, TINTE)
        val cx = x + b - 50; val cy = y + 50
        g.kreis(cx, cy, 24, c(0xFF5A5F))
        g.linie(cx - 8, cy - 8, cx + 8, cy + 8, WEISS, 4.5f); g.linie(cx + 8, cy - 8, cx - 8, cy + 8, WEISS, 4.5f)
        oKnopf(rund(cx, cy, 30.0)) { overlay = 0 }
        return x to y
    }

    private fun grosserKnopf(g: Graphics2D, x: Double, y: Double, b: Double, h: Double, name: String,
                             grund: Color, groesse: Int = 22, aktion: () -> Unit) {
        g.kasten(x, y + 4, b, h, 18, c(0x1B1440, 40))
        g.kasten(x, y, b, h, 18, grund)
        g.text(name, x + b / 2, y + h / 2 + groesse * 0.36, groesse, TINTE, true, MITTE, (b - 30).toInt())
        oKnopf(RoundRectangle2D.Double(x, y, b, h, 36.0, 36.0), aktion)
    }

    private fun maleOverlay(g: Graphics2D) {
        g.color = c(0x1B1440, 150)
        g.fill(Rectangle2D.Double(-4000.0, -4000.0, 8000.0 + VB, 8000.0 + VH))
        when (overlay) {
            1 -> maleGalerie(g)
            2 -> maleMischer(g)
            3 -> maleElternFrage(g)
            4 -> maleElternMenue(g)
            5 -> maleDrucken(g)
        }
    }

    /** Druckfenster: links der Bon, wie er herauskommt, rechts Größe und Drucker. */
    private fun maleDrucken(g: Graphics2D) {
        val (x, y) = rahmen(g, 1100.0, 720.0, "Drucken")
        val b = bon; val ansicht = bonAnsicht
        if (b != null && ansicht != null) {
            val s = 580.0 / (BON_BREITE * BLATT_B / BLATT_H.toDouble())      // für beide Größen derselbe Maßstab
            val bb = b.breite * s; val bh = b.hoehe * s
            val px = x + 60; val py = y + 96
            g.kasten(px - 14, py - 10 + 4, bb + 28, bh + 24, 6, c(0x1B1440, 40))
            g.kasten(px - 14, py - 10, bb + 28, bh + 24, 6, c(0xFDFCF8), c(0xE6DCC8), 2f)
            val lage = g.transform
            g.translate(px, py); g.scale(s, s)
            g.drawImage(ansicht, 0, 0, null)
            g.transform = lage
        }
        val rx = x + 510
        schalter(g, rx, y + 100, "Größe", listOf("Klein", "Groß"), if (druckGross) 1 else 0) {
            druckGross = it == 1
            neueVorschau()
        }
        g.text(if (druckGross) "ungefähr 7 × 11 cm, längs auf der Rolle" else "ungefähr 7 × 4,5 cm, quer auf der Rolle",
            rx, y + 192, 17, TINTE_HELL, false, LINKS, 520)

        g.text("Bondrucker (80-mm-Rolle)", rx, y + 262, 24, TINTE)
        val drucker = Plattform.bonDrucker
        if (drucker.isEmpty()) {
            g.text("Es ist noch keiner eingestellt.", rx, y + 294, 18, TINTE_HELL, false, LINKS, 520)
            if (Plattform.kannBon) grosserKnopf(g, rx, y + 318, 520.0, 76.0, "Drucker einstellen (Eltern)", c(0xEDE7FF), 22) { oeffneEltern() }
        } else {
            g.text(drucker, rx, y + 294, 18, TINTE_HELL, false, LINKS, 520)
            if (druckLaeuft) g.text("Bitte warten …", rx, y + 364, 22, TINTE)
            else grosserKnopf(g, rx, y + 318, 520.0, 76.0, "Bon drucken", c(0xFFD23F), 26) { druckeBon() }
        }
        if (druckStand.isNotEmpty()) zeilen(g, druckStand, rx, y + 430, 18, if (druckFehler) c(0xC62828) else c(0x2E7D32), 520)

        g.linie(rx, y + 500, rx + 520, y + 500, c(0xF0E2C8), 3f)
        g.text("Normaler Drucker", rx, y + 544, 24, TINTE)
        g.text("In Farbe auf einem ganzen Blatt.", rx, y + 576, 18, TINTE_HELL, false, LINKS, 520)
        grosserKnopf(g, rx, y + 596, 520.0, 64.0, "Auf Papier drucken (A4)", c(0xDDEBFF), 22) { druckBild?.let { Plattform.drucken(it) } }
    }

    /** Text, der bei Bedarf auf zwei Zeilen umbricht. */
    private fun zeilen(g: Graphics2D, text: String, x: Double, y: Double, groesse: Int, farbe: Color, platz: Int) {
        var erste = ""
        val worte = text.split(" ")
        var i = 0
        while (i < worte.size && (erste.isEmpty() || g.textBreite(erste + " " + worte[i], groesse) <= platz)) {
            erste = if (erste.isEmpty()) worte[i] else erste + " " + worte[i]
            i++
        }
        g.text(erste, x, y, groesse, farbe, true, LINKS, platz)
        if (i < worte.size) g.text(worte.drop(i).joinToString(" "), x, y + groesse * 1.4, groesse, farbe, true, LINKS, platz)
    }

    /** Kleines Vorschaubild; wird beim ersten Mal im Hintergrund geladen und dann nachgezeichnet. */
    private fun daumenBild(eintrag: BildEintrag): BufferedImage? {
        daumen[eintrag.name]?.let { return it }
        if (daumenLaedt.add(eintrag.name)) Speicher.lade(eintrag) { voll ->
            if (voll != null) {
                val klein = BufferedImage(480, 300, BufferedImage.TYPE_INT_RGB)
                val g = klein.createGraphics()
                schoen(g)
                g.drawImage(voll, 0, 0, 480, 300, null)
                g.dispose()
                daumen[eintrag.name] = klein
                host.neuZeichnen()
            }
        }
        return daumen[eintrag.name]
    }

    private fun maleGalerie(g: Graphics2D) {
        val (x, y) = rahmen(g, 1100.0, 640.0, "Meine Bilder")
        if (galerie.isEmpty()) {
            g.text("Hier ist noch nichts.", VB / 2, y + 290, 28, TINTE, true, MITTE)
            g.text("Mal ein Bild und tippe oben auf „Speichern“.", VB / 2, y + 334, 20, TINTE_HELL, false, MITTE)
            return
        }
        val seiten = (galerie.size + 7) / 8
        seite = seite.coerceIn(0, seiten - 1)
        for (i in 0 until 8) {
            val datei = galerie.getOrNull(seite * 8 + i) ?: break
            val bx = x + 40 + (i % 4) * 260
            val by = y + 110 + (i / 4) * 200
            g.kasten(bx - 4, by - 2, 248, 162, 14, c(0x7A5C2E, 40))
            val alt = g.clip
            g.clip(RoundRectangle2D.Double(bx, by, 240.0, 150.0, 24.0, 24.0))
            val klein = daumenBild(datei)
            if (klein != null) g.drawImage(klein, bx.toInt(), by.toInt(), 240, 150, null)
            else { g.color = WEISS; g.fillRect(bx.toInt(), by.toInt(), 240, 150) }
            g.clip = alt
            g.kasten(bx, by, 240, 150, 12, null, TINTE, 3f)
            oKnopf(RoundRectangle2D.Double(bx, by, 240.0, 150.0, 24.0, 24.0)) { ladeBild(datei) }
        }
        if (seiten > 1) {
            val my = y + 570
            g.text("Seite ${seite + 1} von $seiten", VB / 2, my + 8, 20, TINTE, true, MITTE)
            if (seite > 0) {
                g.kreis(VB / 2 - 150, my, 30, c(0xFFD23F))
                g.form(pfad(VB / 2 - 140, my - 13, VB / 2 - 140, my + 13, VB / 2 - 164, my), TINTE, TINTE, 2f)
                oKnopf(rund(VB / 2 - 150.0, my, 34.0)) { seite-- }
            }
            if (seite < seiten - 1) {
                g.kreis(VB / 2 + 150, my, 30, c(0xFFD23F))
                g.form(pfad(VB / 2 + 140, my - 13, VB / 2 + 140, my + 13, VB / 2 + 164, my), TINTE, TINTE, 2f)
                oKnopf(rund(VB / 2 + 150.0, my, 34.0)) { seite++ }
            }
        }
    }

    private fun nimmEigeneFarbe(f: Color) {
        eigeneFarbe = f
        farbIndex = PALETTE.size
        overlay = 0
        sag("Deine eigene Farbe!", "Die hast du selbst ausgesucht.", f)
    }

    private fun maleMischer(g: Graphics2D) {
        val (x, y) = rahmen(g, 790.0, 520.0, "Farben mischen")
        val stufen = listOf(0.32f to 1f, 0.6f to 1f, 0.9f to 1f, 0.9f to 0.76f, 0.9f to 0.52f)
        for (zeile in stufen.indices) for (spalte in 0 until 12) {
            val f = Color.getHSBColor(spalte / 12f, stufen[zeile].first, stufen[zeile].second)
            val cx = x + 76 + spalte * 58; val cy = y + 126 + zeile * 58
            g.kreis(cx, cy, 25, f, c(0x000000, 30), 2f)
            oKnopf(rund(cx, cy, 28.0)) { nimmEigeneFarbe(f) }
        }
        val extra = listOf(WEISS, c(0xD9D9D9), c(0x9E9E9E), c(0x5A5A5A), c(0xF8D7B5), c(0xE0AC7E), c(0xB57A4E), c(0x7A4A2A))
        for ((i, f) in extra.withIndex()) {
            val cx = x + 76 + (i + 2) * 58; val cy = y + 126 + 5 * 58 + 12
            g.kreis(cx, cy, 25, f, c(0x000000, 60), 2f)
            oKnopf(rund(cx, cy, 28.0)) { nimmEigeneFarbe(f) }
        }
    }

    private fun maleElternFrage(g: Graphics2D) {
        val (x, y) = rahmen(g, 640.0, 380.0, "Nur für Eltern")
        g.text("Wie viel ist $frageA + $frageB?", VB / 2, y + 160, 40, TINTE, true, MITTE)
        for ((i, a) in antworten.withIndex()) {
            grosserKnopf(g, x + 70 + i * 176, y + 220, 150.0, 90.0, a.toString(), c(0xFFD23F), 36) {
                overlay = if (a == frageA + frageB) 4 else 0
                updateStand = ""; loeschenBestaetigen = false
            }
        }
    }

    // ---- Einstellungen mit Info und Update ------------------------------------------

    private fun schalter(g: Graphics2D, x: Double, y: Double, name: String, wahl: List<String>, gewaehlt: Int, setze: (Int) -> Unit) {
        g.text(name, x, y + 36, 22, TINTE)
        val b = if (wahl.size == 2) 96.0 else 112.0
        val x0 = x + 520 - wahl.size * b
        g.kasten(x0 - 4, y + 2, wahl.size * b + 8, 56, 28, c(0xEDE3D0))
        for ((i, w) in wahl.withIndex()) {
            if (i == gewaehlt) g.kasten(x0 + i * b, y + 6, b, 48, 24, c(0xFFD23F), TINTE, 2.5f)
            g.text(w, x0 + i * b + b / 2, y + 37, 18, TINTE, i == gewaehlt, MITTE, b.toInt() - 12)
            oKnopf(RoundRectangle2D.Double(x0 + i * b, y, b, 60.0, 48.0, 48.0)) { setze(i) }
        }
    }

    private fun sucheUpdate() {
        updateStand = "Suche nach einer neuen Version …"
        Plattform.sucheUpdate { neu, fehler ->
            updateNeu = neu
            updateStand = when {
                fehler != null -> "Das hat nicht geklappt: $fehler"
                neu == null -> "Die App ist auf dem neuesten Stand."
                else -> "Version $neu ist da."
            }
            host.neuZeichnen()
        }
    }

    private fun installiereUpdate() {
        updateLaeuft = true
        updateStand = "Lade die neue Version …"
        Plattform.installiereUpdate { stand, fertig ->
            updateStand = stand
            if (fertig) updateLaeuft = false
            host.neuZeichnen()
        }
    }

    private fun maleElternMenue(g: Graphics2D) {
        val (x, y) = rahmen(g, 1240.0, 720.0, "Einstellungen")
        // links: die Schalter
        val lx = x + 50
        schalter(g, lx, y + 100, "Kleks spricht", listOf("An", "Aus"), if (sprechen) 0 else 1) { setzeSprechen(it == 0) }
        schalter(g, lx, y + 168, "Geräusche", listOf("An", "Aus"), if (geraeusche) 0 else 1) { setzeGeraeusche(it == 0); if (it == 0) Klang.ding() }
        schalter(g, lx, y + 236, "Sprechtempo", listOf("Langsam", "Normal", "Schnell"), tempo) {
            tempo = it; Sprecher.tempo = it
            Speicher.setzeWert("tempo", it.toString())
            sag("So spreche ich jetzt.", "Gefällt dir das Tempo?")
        }
        schalter(g, lx, y + 304, "Tiere bewegen sich", listOf("An", "Aus"), if (bewegungAn) 0 else 1) {
            bewegungAn = it == 0
            Speicher.setzeWert("bewegung", if (bewegungAn) "an" else "aus")
        }
        g.text("Sterne: ${wiese.sterne}", lx, y + 412, 22, TINTE)
        grosserKnopf(g, lx + 250, y + 376, 270.0, 56.0, if (loeschenBestaetigen) "Wirklich? Noch mal tippen" else "Zurücksetzen", c(0xFFE0DE), 18) {
            if (loeschenBestaetigen) { wiese.loescheStand(); loeschenBestaetigen = false } else loeschenBestaetigen = true
        }
        var ky = y + 448
        if (Plattform.kannBon) {
            val name = Plattform.bonDrucker
            grosserKnopf(g, lx, ky, 520.0, 56.0, if (name.isEmpty()) "Bondrucker einstellen (80 mm)" else "Bondrucker: $name", c(0xEDE7FF), 18) {
                Plattform.waehleBonDrucker { druckStand = ""; host.neuZeichnen() }
            }
            ky += 66
        }
        if (Plattform.kannOrdner) { grosserKnopf(g, lx, ky, 520.0, 56.0, "Bilder-Ordner öffnen", c(0xDFF5D8), 18) { Plattform.oeffneOrdner() }; ky += 66 }
        if (Plattform.kannVollbild) { grosserKnopf(g, lx, ky, 520.0, 56.0, "Vollbild an / aus  (F11)", c(0xDDEBFF), 18) { overlay = 0; vollbild() }; ky += 66 }
        grosserKnopf(g, lx, ky, 520.0, 56.0, "Farbenfreunde beenden", c(0xEDE3D0), 18) { beenden() }

        // rechts: Info und Update
        val rx = x + 640
        g.kasten(rx, y + 96, 550.0, 574.0, 26, WEISS, c(0xF0E2C8), 3f)
        g.logo(rx + 62, y + 160, 1.5)
        g.text("Farbenfreunde", rx + 120, y + 158, 32, TINTE)
        g.text("Version ${Plattform.version} für ${Plattform.name}", rx + 120, y + 190, 18, TINTE_HELL, false, LINKS, 400)
        g.text("Deine Bilder liegen hier:", rx + 36, y + 262, 18, TINTE)
        g.text(Speicher.ort, rx + 36, y + 288, 16, TINTE_HELL, false, LINKS, 480)
        g.text("Spiele: ${wiese.spiele.size}   ·   Bilder: ${Speicher.bilder().size}   ·   Sterne: ${wiese.sterne}", rx + 36, y + 334, 16, TINTE_HELL, false, LINKS, 480)
        g.linie(rx + 30, y + 366, rx + 520, y + 366, c(0xF0E2C8), 3f)
        g.text("Update", rx + 36, y + 412, 24, TINTE)
        if (!Plattform.kannUpdate) {
            g.text("Neue Versionen gibt es als Paket zum Entpacken.", rx + 36, y + 448, 17, TINTE_HELL, false, LINKS, 480)
        } else {
            val text = if (updateStand.isEmpty() && updateNeu != null) "Version $updateNeu ist da." else updateStand
            g.text(if (text.isEmpty()) "Hier holst du dir die neueste Version." else text, rx + 36, y + 448, 18,
                if (updateNeu != null) c(0x2E7D32) else TINTE_HELL, updateNeu != null, LINKS, 480)
            if (updateLaeuft) g.text("Bitte warten …", rx + 36, y + 520, 20, TINTE)
            else if (updateNeu != null) grosserKnopf(g, rx + 36, y + 480, 478.0, 72.0, "Version $updateNeu installieren", c(0xB9F0C8), 22) { installiereUpdate() }
            else grosserKnopf(g, rx + 36, y + 480, 478.0, 72.0, "Nach Update suchen", c(0xFFD23F), 22) { sucheUpdate() }
            g.text("Android fragt vor dem Installieren noch einmal nach.", rx + 36, y + 590, 15, TINTE_HELL, false, LINKS, 480)
        }
    }
}
