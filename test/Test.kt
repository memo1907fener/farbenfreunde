// Automatischer Probelauf ohne Bildschirm: bedient die App wie ein Kind, prüft die Ergebnisse und speichert Bilder davon.

import java.awt.Color
import java.awt.image.BufferedImage
import java.io.File
import javax.imageio.ImageIO
import kotlin.math.abs

/** Ein Fenster-Ersatz für den Probelauf: nur eine Größe, gezeichnet wird auf Zuruf. */
class TestWirt(override var breite: Int, override var hoehe: Int) : Gastgeber {
    override fun neuZeichnen() {}
    override fun neuZeichnen(x: Int, y: Int, b: Int, h: Int) {}
}
fun neueApp() = MalApp(TestWirt(1600, 960))
fun MalApp.setSize(b: Int, h: Int) { (host as TestWirt).breite = b; (host as TestWirt).hoehe = h }
fun MalApp.paint(g: java.awt.Graphics) = zeichne(g as java.awt.Graphics2D, null)
val MalApp.width get() = host.breite
val MalApp.height get() = host.hoehe

val leinwand = BufferedImage(1600, 960, BufferedImage.TYPE_INT_RGB)

/** Zeichnet die Oberfläche neu, damit sich die Knöpfe wie im echten Fenster neu anmelden. */
fun frisch(app: MalApp) { val g = leinwand.createGraphics(); app.paint(g); g.dispose() }

fun foto(app: MalApp, name: String) {
    val b = BufferedImage(app.width, app.height, BufferedImage.TYPE_INT_RGB)
    val g = b.createGraphics()
    app.paint(g)
    g.dispose()
    ImageIO.write(b, "png", File(name))
    println("Foto: $name")
}

fun tipp(app: MalApp, ort: Pair<Double, Double>) = tipp(app, ort.first, ort.second)
fun tipp(app: MalApp, x: Double, y: Double) { app.druck(x, y); app.los(); frisch(app) }

fun strichzug(app: MalApp, punkte: List<Pair<Double, Double>>) {
    app.druck(punkte[0].first, punkte[0].second)
    for (p in punkte.drop(1)) app.zieh(p.first, p.second)
    app.los()
    frisch(app)
}

fun linie(x1: Double, y1: Double, x2: Double, y2: Double, n: Int = 30) =
    (0..n).map { x1 + (x2 - x1) * it / n to y1 + (y2 - y1) * it / n }

fun welle(x0: Double, y: Double, laenge: Double, hoehe: Double) =
    (0..60).map { x0 + laenge * it / 60 to y + hoehe * Math.sin(it / 6.0) }

/** Farbe des fertigen Bildes an einem Punkt der Oberfläche. */
fun farbeBei(app: MalApp, x: Double, y: Double): Color {
    val b = app.bild.flach()
    return Color(b.getRGB(((x - MX) * K).toInt(), ((y - MY) * K).toInt()))
}
fun aehnlich(a: Color, b: Color) = abs(a.red - b.red) + abs(a.green - b.green) + abs(a.blue - b.blue) < 40
val ROT = PALETTE[0].farbe; val ORANGE = PALETTE[1].farbe; val BLAU = PALETTE[6].farbe

fun werkzeug(app: MalApp, nr: Int) = tipp(app, werkzeugOrt(nr))

fun main(args: Array<String>) {
    try {
        probelauf(args)
    } catch (e: Throwable) {
        println("FEHLER im Probelauf: $e")
        e.printStackTrace(System.out)
        System.exit(1)
    }
}

fun probelauf(args: Array<String>) {
    val aus = args.getOrElse(0) { "." }
    File(aus).mkdirs()
    val app = neueApp()
    app.sprechen = false; app.bewegungAn = false
    Klang.an = false
    app.setSize(1600, 960)
    foto(app, "$aus/01_start.png")

    // ---- alle Stifte einmal, je links der Mitte --------------------------------------
    val farben = mapOf(0 to 0, 1 to 6, 2 to 2, 3 to 4, 4 to 5, 5 to 0, 6 to 8, 9 to 7, 10 to 0)
    var zeile = 0
    for (w in listOf(0, 1, 2, 3, 4, 5, 6, 10, 9)) {
        werkzeug(app, w); check(app.werkzeug == w)
        tipp(app, farbOrt(farben[w]!!))
        tipp(app, dickeOrt(if (zeile < 4) 2 else 1))
        strichzug(app, welle(290.0, 150.0 + zeile * 70, 440.0, 16.0))
        zeile++
    }
    foto(app, "$aus/02_stifte.png")

    // ---- 3 · Musterstift: jedes Muster eine Zeile ------------------------------------
    tipp(app, app.leistenOrte["Neu"]!!)                                     // Neu
    werkzeug(app, W_MUSTER); tipp(app, dickeOrt(1))
    for (m in MUSTER.indices) {
        check(app.muster == m) { "Muster $m erwartet, ist ${app.muster}" }
        tipp(app, farbOrt(listOf(0, 2, 9, 6, 8, 5)[m]))
        strichzug(app, welle(280.0, 160.0 + m * 100, 1000.0, 22.0))
        werkzeug(app, W_MUSTER)                                // noch mal tippen = nächstes Muster
    }
    check(app.muster == 0) { "Muster läuft nicht im Kreis" }
    foto(app, "$aus/03_muster.png")

    // ---- 3 · Spiegel -------------------------------------------------------------------
    tipp(app, app.leistenOrte["Neu"]!!)
    tipp(app, SPIEGEL_ORT); check(app.spiegel == 1)
    werkzeug(app, 1); tipp(app, farbOrt(6)); tipp(app, dickeOrt(2))
    strichzug(app, linie(400.0, 200.0, 600.0, 500.0))
    check(aehnlich(farbeBei(app, 500.0, 350.0), BLAU)) { "Strich fehlt" }
    val gespiegelt = MX + BLATT_B - (500.0 - MX)
    check(aehnlich(farbeBei(app, gespiegelt, 350.0), BLAU)) { "Spiegelbild fehlt" }
    werkzeug(app, 5); strichzug(app, welle(300.0, 620.0, 380.0, 40.0))
    werkzeug(app, W_MUSTER); tipp(app, farbOrt(0)); strichzug(app, linie(300.0, 180.0, 700.0, 140.0))
    foto(app, "$aus/04_spiegel.png")
    tipp(app, app.leistenOrte["Neu"]!!)
    tipp(app, SPIEGEL_ORT); check(app.spiegel == 2)
    werkzeug(app, 5); tipp(app, dickeOrt(1))
    strichzug(app, (0..80).map { 800.0 + it * 3.2 to 440.0 - 90 * Math.sin(it / 13.0) - it * 0.6 })
    werkzeug(app, 6); tipp(app, farbOrt(7)); strichzug(app, linie(830.0, 470.0, 960.0, 560.0))
    werkzeug(app, W_MUSTER); tipp(app, farbOrt(0)); strichzug(app, linie(860.0, 400.0, 1000.0, 330.0))
    foto(app, "$aus/05_kaleidoskop.png")
    tipp(app, SPIEGEL_ORT); check(app.spiegel == 0)
    tipp(app, app.leistenOrte["Neu"]!!)

    // ---- 1 · Figuren: setzen, bemalen, anfassen ----------------------------------------
    tipp(app, reiterOrt(2)); tipp(app, vorlageOrt(1)); check(app.bild.welt == 1) { "Welt nicht gesetzt" }
    tipp(app, reiterOrt(1)); tipp(app, vorlageOrt(0)); check(app.stempelArt == F_TIER)
    tipp(app, 600.0, 480.0)                                    // Katze in Standardgröße
    check(app.bild.figuren.size == 1) { "Katze fehlt" }
    val weiss = farbeBei(app, 600.0, 520.0)
    check(aehnlich(weiss, Color.WHITE)) { "Katzenbauch nicht weiß: $weiss" }

    werkzeug(app, W_FUELLEIMER); tipp(app, farbOrt(1))
    tipp(app, 600.0, 540.0)                                    // Bauch orange füllen
    check(aehnlich(farbeBei(app, 600.0, 540.0), ORANGE)) { "Füllen auf der Figur klappt nicht" }
    check(!aehnlich(farbeBei(app, 600.0, 420.0), ORANGE)) { "Füllung ist in den Kopf gelaufen" }
    tipp(app, farbOrt(7)); tipp(app, 300.0, 150.0)             // Himmel lila – das Papier unter der Katze
    check(aehnlich(farbeBei(app, 300.0, 150.0), PALETTE[7].farbe)) { "Papier füllen klappt nicht" }

    werkzeug(app, 0); tipp(app, farbOrt(0)); tipp(app, dickeOrt(3))
    strichzug(app, linie(590.0, 425.0, 900.0, 425.0))          // beginnt auf dem Kopf, läuft weit hinaus
    check(aehnlich(farbeBei(app, 600.0, 425.0), ROT)) { "Strich auf der Figur fehlt" }
    check(!aehnlich(farbeBei(app, 850.0, 425.0), ROT)) { "Strich ist über den Rand der Figur gelaufen" }
    foto(app, "$aus/06_katze_bemalt.png")

    werkzeug(app, W_HAND)
    strichzug(app, linie(600.0, 480.0, 1000.0, 400.0))         // Katze verschieben
    val katze = app.bild.figuren.last()
    check(abs(katze.x - (1000.0 - MX)) < 2 && abs(katze.y - (400.0 - MY)) < 2) { "Katze nicht verschoben: ${katze.x}, ${katze.y}" }
    check(aehnlich(farbeBei(app, 1000.0, 460.0), ORANGE)) { "Bemalung ist nicht mitgewandert" }
    check(!aehnlich(farbeBei(app, 600.0, 540.0), ORANGE)) { "alte Stelle noch bemalt" }
    check(app.auswahl == katze.id) { "Katze nicht ausgewählt" }
    foto(app, "$aus/07_katze_verschoben.png")

    val griff = katze.ecke(36.0, 36.0)                          // Griff: drehen und vergrößern
    strichzug(app, linie(griff.x + MX, griff.y + MY, griff.x + MX + 40, griff.y + MY + 120))
    val gedreht = app.bild.figur(katze.id)!!
    check(gedreht.groesse > katze.groesse * 1.2 && abs(gedreht.winkel) > 0.1) { "Drehen/Vergrößern klappt nicht" }
    foto(app, "$aus/08_katze_gedreht.png")

    app.zurueck(); frisch(app)
    check(abs(app.bild.figur(katze.id)!!.winkel) < 0.001) { "Zurück stellt Drehung nicht wieder her" }
    app.vor(); frisch(app)

    tipp(app, reiterOrt(3)); tipp(app, vorlageOrt(4)); tipp(app, 420.0, 600.0)     // Haus
    tipp(app, reiterOrt(0)); tipp(app, farbOrt(2)); tipp(app, vorlageOrt(3)); tipp(app, 400.0, 250.0)  // Stern
    tipp(app, reiterOrt(1)); tipp(app, vorlageOrt(1)); tipp(app, 700.0, 620.0)     // Hund
    check(app.bild.figuren.size == 4)
    werkzeug(app, W_HAND)
    tipp(app, 420.0, 600.0)                                    // Haus antippen = auswählen
    val haus = app.bild.figur(app.auswahl)!!
    check(haus.art == F_STICKER) { "falsche Figur gewählt" }
    val weg = haus.ecke(-36.0, -36.0)
    tipp(app, weg.x + MX, weg.y + MY)                          // Knopf „weg damit“
    check(app.bild.figuren.size == 3 && app.auswahl == -1L) { "Löschen klappt nicht" }
    app.zurueck(); frisch(app); check(app.bild.figuren.size == 4) { "Zurück bringt Figur nicht wieder" }
    tipp(app, 700.0, 620.0)                                    // Hund auswählen
    foto(app, "$aus/09_figuren.png")

    // ---- Speichern, Galerie, Laden ------------------------------------------------------
    app.speichern()
    check(bilderOrdner().listFiles()!!.isNotEmpty()) { "nichts gespeichert" }
    tipp(app, app.leistenOrte["Meine Bilder"]!!); check(app.overlay == 1) { "Galerie nicht offen" }
    foto(app, "$aus/10_galerie.png")
    tipp(app, 250.0 + 40 + 100, 160.0 + 110 + 60)
    check(app.overlay == 0 && app.bild.figuren.isEmpty()) { "Bild nicht geladen" }
    check(aehnlich(farbeBei(app, 300.0, 150.0), PALETTE[7].farbe)) { "geladenes Bild stimmt nicht" }

    bonTest(app, aus)

    // ---- Farbmischer, Eltern, kleines Fenster ---------------------------------------------
    tipp(app, farbOrt(PALETTE.size)); check(app.overlay == 2)
    tipp(app, 405.0 + 76 + 9 * 58, 220.0 + 126 + 58)
    check(app.overlay == 0 && app.farbIndex == PALETTE.size) { "eigene Farbe nicht gesetzt" }
    tipp(app, app.leistenOrte["Eltern"]!!); check(app.overlay == 3) { "Elternfrage nicht offen" }
    app.overlay = 0
    tipp(app, app.leistenOrte["Neu"]!!)
    app.setSize(1100, 800)
    foto(app, "$aus/11_kleines_fenster.png")

    spieleTest(app, aus)

    // ---- 2 · Tiergeräusche: vorhanden, hörbar laut, nicht übersteuert ----------------------
    for (t in TIERE.indices) {
        val d = Klang.tierDaten(t)
        var spitze = 0
        for (i in d.indices step 2) spitze = maxOf(spitze, abs((d[i].toInt() and 0xFF) or (d[i + 1].toInt() shl 8)))
        val ms = d.size / 2 * 1000 / 22050
        println("Geräusch ${TIERE[t].name}: $ms ms, Spitze ${spitze * 100 / 32767} %")
        check(ms in 200..1200 && spitze in 2000..32000) { "Geräusch ${TIERE[t].name} unbrauchbar" }
    }
    println("Probelauf ohne Fehler beendet.")
    System.exit(0)
}

// ---------------------------------------------------------------------------
//  Spielewiese: jedes Spiel einmal durchspielen
// ---------------------------------------------------------------------------

fun mitte(r: java.awt.geom.Rectangle2D) = Pair(r.centerX, r.centerY)

fun spieleTest(app: MalApp, aus: String) {
    app.setSize(1600, 960); frisch(app)
    tipp(app, app.leistenOrte["Spiele"]!!); check(app.modus == 1) { "Spielewiese nicht offen" }
    val w = app.wiese
    w.zufall = kotlin.random.Random(42)
    fun schritte(ms: Long) { var rest = ms; while (rest > 0) { w.tick(33); rest -= 33 }; frisch(app) }
    fun zurWiese() { tipp(app, 945.0, 613.0); check(w.aktiv == null && w.feierSeit < 0) { "Knopf Spielewiese in der Feier klappt nicht" } }
    check(w.sterne == 0) { "Sterne sollten bei 0 beginnen" }
    foto(app, "$aus/20_spielewiese.png")

    // ---- Tier-Memory ----
    tipp(app, mitte(w.menueFeld(0)))
    val mem = w.aktiv as Memory
    check(mem.karten.size == 12) { "Memory: falsche Kartenzahl" }
    val falsch = mem.karten.indices.first { mem.karten[it].motiv != mem.karten[0].motiv }
    tipp(app, mitte(mem.feld(0))); schritte(300)
    tipp(app, mitte(mem.feld(falsch))); schritte(300)
    foto(app, "$aus/21_memory.png")
    schritte(1500)
    check(!mem.karten[0].offen && !mem.karten[falsch].offen) { "Memory: falsches Paar bleibt offen" }
    for (m in mem.karten.map { it.motiv }.distinct())
        for (i in mem.karten.indices.filter { mem.karten[it].motiv == m }) { tipp(app, mitte(mem.feld(i))); schritte(300) }
    check(mem.karten.all { it.gefunden }) { "Memory: nicht alle Paare gefunden" }
    schritte(1700)
    check(w.feierSeit >= 0 && w.sterne == 1) { "Memory: keine Feier / kein Stern" }
    check(w.freigeschaltet(8) && !w.freigeschaltet(9)) { "Belohnung falsch freigeschaltet" }
    schritte(900)
    foto(app, "$aus/22_feier.png")
    zurWiese()

    // ---- Ballons platzen ----
    tipp(app, mitte(w.menueFeld(1)))
    val bal = w.aktiv as Ballons
    schritte(1500)
    val fremd = bal.ballons.first { it.farbe != bal.ziel && it.y > SY + 150 && it.y < SY + SH - 60 }
    tipp(app, bal.ort(fremd)); check(bal.getroffen == 0 && fremd.geplatztSeit < 0) { "Ballons: falscher Ballon zählt" }
    var bildGemacht = false
    var versuche = 0
    while (w.feierSeit < 0 && versuche++ < 600) {
        val b = bal.ballons.firstOrNull { it.farbe == bal.ziel && it.geplatztSeit < 0 && it.y > SY + 150 && it.y < SY + SH - 60 }
        if (b != null) tipp(app, bal.ort(b))
        schritte(200)
        if (!bildGemacht && bal.runde == 1 && bal.getroffen == 2) { foto(app, "$aus/23_ballons.png"); bildGemacht = true }
    }
    check(w.feierSeit >= 0 && w.sterne == 2) { "Ballons: nicht geschafft (Runde ${bal.runde}, Treffer ${bal.getroffen})" }
    zurWiese()

    // ---- Tierstimmen raten ----
    tipp(app, mitte(w.menueFeld(2)))
    val ts = w.aktiv as Tierstimmen
    check(ts.wahl.size == 3 && ts.richtig in ts.wahl) { "Tierstimmen: Auswahl stimmt nicht" }
    tipp(app, mitte(ts.karte(ts.wahl.indexOfFirst { it != ts.richtig })))
    check(ts.runde == 0) { "Tierstimmen: falsche Antwort zählt" }
    schritte(200)
    foto(app, "$aus/24_tierstimmen.png")
    repeat(5) {
        tipp(app, mitte(ts.karte(ts.wahl.indexOf(ts.richtig))))
        schritte(2100)
    }
    schritte(300)
    check(w.feierSeit >= 0 && w.sterne == 3) { "Tierstimmen: nicht geschafft (Runde ${ts.runde})" }
    zurWiese()

    // ---- Puzzle ----
    tipp(app, mitte(w.menueFeld(3)))
    val pz = w.aktiv as Puzzle
    check(pz.phase == 0 && pz.auswahl.size >= 4) { "Puzzle: eigene Bilder fehlen in der Auswahl (${pz.auswahl.size})" }
    foto(app, "$aus/25_puzzle_wahl.png")
    fun loese(bisAuf: Int = 0) {
        while (pz.teile.count { !it.fest } > bisAuf) {
            val t = pz.teile.last { !it.fest }
            strichzug(app, linie(t.x + pz.teilB / 2, t.y + pz.teilH / 2, pz.zielX(t) + pz.teilB / 2, pz.zielY(t) + pz.teilH / 2, 12))
            check(t.fest) { "Puzzle: Teil rastet nicht ein" }
        }
    }
    tipp(app, mitte(pz.wahlFeld(0)))
    check(pz.phase == 1 && pz.teile.size == 4) { "Puzzle: startet nicht" }
    loese()
    schritte(1200)
    check(w.feierSeit >= 0 && w.sterne == 4) { "Puzzle: nicht geschafft" }
    tipp(app, 384.0, 878.0)                                    // Stufe: 9 Teile
    check(pz.stufe == 1 && pz.teile.size == 9 && w.feierSeit < 0) { "Puzzle: Stufe wechseln klappt nicht" }
    loese(4)
    val halb = pz.teile.last { !it.fest }
    app.druck(halb.x + 20, halb.y + 20); app.zieh(1050.0, 420.0); frisch(app)
    foto(app, "$aus/26_puzzle.png")
    app.los()
    loese()
    schritte(1200)
    check(w.feierSeit >= 0 && w.sterne == 6) { "Puzzle 9 Teile: Sterne stimmen nicht (${w.sterne})" }

    zurWiese()
    foto(app, "$aus/30_spielewiese_acht.png")
    var soll = w.sterne
    fun gefeiert(name: String) { soll++; check(w.feierSeit >= 0 && w.sterne == soll) { "$name: nicht geschafft (Sterne ${w.sterne}, erwartet $soll)" } }

    // ---- Versteckspiel ----
    tipp(app, mitte(w.menueFeld(4)))
    val vs = w.aktiv as Versteck
    check(vs.tiere.size == 3) { "Versteck: falsche Tierzahl" }
    val leer = vs.plaetze.indices.first { i -> vs.tiere.none { it.platz == i } }
    tipp(app, vs.plaetze[leer].x, vs.plaetze[leer].y + 60)
    val fremdes = vs.tiere.first { it !== vs.gesucht }
    tipp(app, vs.ort(fremdes)); check(fremdes.gefundenSeit < 0) { "Versteck: falsches Tier zählt" }
    foto(app, "$aus/31_versteck.png")
    repeat(3) {
        val t = vs.gesucht
        tipp(app, vs.ort(t)); check(t.gefundenSeit >= 0) { "Versteck: gesuchtes Tier nicht gefunden" }
        schritte(2000)
    }
    schritte(600); gefeiert("Versteck")
    tipp(app, 384.0, 878.0); check(vs.stufe == 1 && vs.tiere.size == 5) { "Versteck: Stufe schwer klappt nicht" }
    schritte(100); foto(app, "$aus/32_versteck_schwer.png")
    w.betreten(); frisch(app)

    // ---- Schatten zuordnen ----
    tipp(app, mitte(w.menueFeld(5)))
    val sc = w.aktiv as Schatten
    val erstes = sc.stuecke[0]; val anderes = sc.stuecke[1]
    strichzug(app, linie(erstes.x, erstes.y, anderes.sx, anderes.sy, 10)); schritte(400)
    check(!erstes.fest && abs(erstes.x - erstes.hx) < 1 && abs(erstes.y - erstes.hy) < 1) { "Schatten: falscher Schatten wird angenommen" }
    strichzug(app, linie(erstes.x, erstes.y, erstes.sx, erstes.sy, 10)); schritte(400)
    check(erstes.fest) { "Schatten: richtiger Schatten wird nicht angenommen" }
    app.druck(anderes.x, anderes.y); app.zieh(anderes.x + 120, anderes.y + 130); frisch(app)
    foto(app, "$aus/33_schatten.png")
    app.los(); schritte(400)
    for (st in sc.stuecke.filter { !it.fest }) { strichzug(app, linie(st.x, st.y, st.sx, st.sy, 10)); schritte(400) }
    schritte(1800); gefeiert("Schatten")
    w.betreten(); frisch(app)

    // ---- Punkte verbinden ----
    tipp(app, mitte(w.menueFeld(6)))
    val pk = w.aktiv as Punkte
    tipp(app, pk.ort(2)); check(pk.naechster == 0) { "Punkte: falscher Punkt zählt" }
    tipp(app, pk.ort(0)); tipp(app, pk.ort(1)); check(pk.naechster == 2) { "Punkte: Antippen klappt nicht" }
    app.druck(pk.ort(2).first, pk.ort(2).second); app.zieh(pk.ort(2).first + 60, pk.ort(2).second + 40); schritte(100)
    foto(app, "$aus/34_punkte.png")
    for (i in 3 until pk.bild.punkte.size) app.zieh(pk.ort(i).first, pk.ort(i).second)   // mit dem Finger durchfahren
    app.los(); frisch(app)
    check(pk.naechster == pk.bild.punkte.size) { "Punkte: Durchziehen klappt nicht (${pk.naechster})" }
    schritte(900); foto(app, "$aus/35_punkte_fertig.png")
    schritte(1400); gefeiert("Punkte")
    tipp(app, 560.0, 613.0)                                     // Knopf „Ausmalen“
    check(app.modus == 0 && app.werkzeug == W_FUELLEIMER) { "Ausmalen führt nicht zum Malen" }
    tipp(app, farbOrt(0)); tipp(app, MX + BLATT_B / 2.0, MY + BLATT_H / 2.0)
    check(aehnlich(farbeBei(app, MX + BLATT_B / 2.0, MY + BLATT_H / 2.0), ROT)) { "Ausmalbild lässt sich nicht füllen" }
    check(aehnlich(farbeBei(app, MX + 30.0, MY + 30.0), Color.WHITE)) { "Farbe ist aus dem Ausmalbild gelaufen" }
    foto(app, "$aus/36_ausmalen.png")
    tipp(app, app.leistenOrte["Spiele"]!!); check(app.modus == 1)

    // ---- Verkleiden ----
    tipp(app, mitte(w.menueFeld(7)))
    val vk = w.aktiv as Verkleiden
    val lx = SX + 934
    tipp(app, lx + 46, SY + 92 + 46); check(vk.hutNr == 0) { "Verkleiden: Hut klappt nicht" }
    tipp(app, lx + 46, SY + 252 + 46); check(vk.brilleNr == 0) { "Verkleiden: Brille klappt nicht" }
    tipp(app, lx + 102 + 46, SY + 412 + 46); check(vk.halsNr == 1) { "Verkleiden: Halsschmuck klappt nicht" }
    foto(app, "$aus/37_verkleiden.png")
    tipp(app, SX + 828, SY + 360); check(vk.modell == 1) { "Verkleiden: Figur wechseln klappt nicht" }
    tipp(app, lx + 46, SY + 92 + 46); check(vk.hutNr == -1) { "Verkleiden: Hut absetzen klappt nicht" }
    tipp(app, lx + 3 * 102 + 46, SY + 92 + 46)
    val fotosVorher = bilderOrdner().listFiles()!!.count { it.name.startsWith("Foto_") }
    tipp(app, lx + 300 + 150, SY + 566 + 40)
    check(bilderOrdner().listFiles()!!.count { it.name.startsWith("Foto_") } == fotosVorher + 1) { "Verkleiden: Foto nicht gespeichert" }
    schritte(900); gefeiert("Verkleiden")

    w.betreten(); frisch(app)
    foto(app, "$aus/40_spielewiese_alle.png")
    check(w.spiele.size == 13) { "Es sollten 13 Spiele sein" }

    // ---- Unterschiede finden ----
    tipp(app, mitte(w.menueFeld(8)))
    val un = w.aktiv as Unterschiede
    check(un.unterschiede.size == 3) { "Unterschiede: falsche Anzahl" }
    tipp(app, un.ort(un.plaetze.indices.first { it !in un.unterschiede }))
    check(un.gefunden.isEmpty()) { "Unterschiede: gleiche Stelle zählt" }
    schritte(800)
    tipp(app, un.ort(un.unterschiede[0])); check(un.gefunden.size == 1) { "Unterschiede: linkes Bild antippen klappt nicht" }
    tipp(app, un.ort(un.unterschiede[1], true)); check(un.gefunden.size == 2) { "Unterschiede: rechtes Bild antippen klappt nicht" }
    foto(app, "$aus/41_unterschiede.png")
    tipp(app, un.ort(un.unterschiede[2], true))
    schritte(1800); gefeiert("Unterschiede")
    w.betreten(); frisch(app)

    // ---- Farben-Xylophon ----
    tipp(app, mitte(w.menueFeld(9)))
    val xy = w.aktiv as Xylophon
    tipp(app, mitte(xy.stab(5))); check(xy.phase == 0) { "Xylophon: freies Spielen klappt nicht" }
    tipp(app, SX + SB / 2, SY + 620.0); check(xy.phase == 1) { "Xylophon: Vorspielen startet nicht" }
    fun wartAufNachspielen() { var n = 0; while (xy.phase != 2 && n++ < 300) schritte(100) }
    wartAufNachspielen()
    tipp(app, mitte(xy.stab(7))); check(xy.pos == 0) { "Xylophon: falscher Ton zählt" }
    schritte(2300); wartAufNachspielen()
    for (r in 0 until 3) {
        val stueck = xy.melodie.toList()
        for ((k, ton) in stueck.withIndex()) {
            tipp(app, mitte(xy.stab(ton))); schritte(150)
            if (r == 1 && k == 1) foto(app, "$aus/42_xylophon.png")
        }
        check(xy.runde == r + 1) { "Xylophon: Runde $r nicht erkannt" }
        if (r < 2) { schritte(2400); wartAufNachspielen() }
    }
    schritte(1300); gefeiert("Xylophon")
    w.betreten(); frisch(app)

    // ---- Malen nach Zahlen ----
    tipp(app, mitte(w.menueFeld(10)))
    val zb = w.aktiv as Zahlenbild
    val fremdesFeld = zb.felder.first { it.nummer != 1 }
    tipp(app, zb.ort(fremdesFeld.zx, fremdesFeld.zy)); check(!fremdesFeld.gefuellt) { "Zahlenbild: falsche Zahl füllt" }
    for ((k, f) in zb.felder.withIndex()) {
        tipp(app, zb.farbKnopf(f.nummer - 1)); tipp(app, zb.ort(f.zx, f.zy))
        check(f.gefuellt) { "Zahlenbild: Feld $k (Zahl ${f.nummer}) lässt sich nicht füllen" }
        if (k == 3) foto(app, "$aus/43_zahlenbild.png")
    }
    schritte(1900); gefeiert("Zahlenbild")
    tipp(app, 384.0, 878.0); check(zb.stufe == 1 && zb.vorlage.farben.size == 6) { "Zahlenbild: Stufe schwer klappt nicht" }
    for ((k, f) in zb.felder.withIndex()) {
        tipp(app, zb.farbKnopf(f.nummer - 1)); tipp(app, zb.ort(f.zx, f.zy))
        check(f.gefuellt) { "Zahlenbild schwer: Feld $k (Zahl ${f.nummer}) lässt sich nicht füllen" }
    }
    soll++                                                      // schwere Stufe: zwei Sterne
    schritte(1900); gefeiert("Zahlenbild schwer")
    w.betreten(); frisch(app)

    // ---- Labyrinth ----
    tipp(app, mitte(w.menueFeld(11)))
    val lb = w.aktiv as Labyrinth
    val pfad = lb.loesung()
    check(pfad.isNotEmpty() && pfad.last() == Pair(lb.breit - 1, lb.hoch - 1)) { "Labyrinth: kein Weg zur Karotte" }
    val startOrt = lb.mitte(0, 0)
    app.druck(startOrt.first, startOrt.second)
    for ((k, p) in pfad.withIndex()) {
        val o = lb.mitte(p.first, p.second); app.zieh(o.first, o.second)
        check(lb.hx == p.first && lb.hy == p.second) { "Labyrinth: Hase folgt nicht (Schritt $k)" }
        if (k == pfad.size / 2) { frisch(app); foto(app, "$aus/44_labyrinth.png") }
    }
    app.los()
    schritte(1800); gefeiert("Labyrinth")
    tipp(app, 384.0, 878.0); check(lb.breit == 10 && lb.loesung().isNotEmpty()) { "Labyrinth: Stufe schwer klappt nicht" }
    val (kx, ky) = app.wiese.let { 1522.0 to 878.0 }
    tipp(app, kx, ky); schritte(200)                             // Kleks antippen: Sterne zeigen den Weg
    foto(app, "$aus/45_labyrinth_schwer.png")
    w.betreten(); frisch(app)

    // ---- Zählen ----
    tipp(app, mitte(w.menueFeld(12)))
    val za = w.aktiv as Zaehlen
    for (r in 0 until 5) {
        check(za.tiere.count { it.nr == za.art } == za.anzahl && za.anzahl in za.antworten) { "Zählen: Aufgabe stimmt nicht" }
        if (r == 0) {
            tipp(app, mitte(za.antwortFeld(za.antworten.indexOfFirst { it != za.anzahl })))
            check(za.runde == 0) { "Zählen: falsche Antwort zählt" }
            val erstes = za.tiere.first { it.nr == za.art }
            tipp(app, erstes.x, erstes.y); check(erstes.zahl == 1) { "Zählen: Antippen zählt nicht" }
        }
        tipp(app, mitte(za.antwortFeld(za.antworten.indexOf(za.anzahl))))
        if (r == 0) { schritte(200); foto(app, "$aus/46_zaehlen.png") }
        schritte(2700)
    }
    schritte(300); gefeiert("Zählen")
    tipp(app, 384.0, 878.0); schritte(100)
    check(za.stufe == 1 && za.tiere.any { it.nr != za.art }) { "Zählen: Stufe schwer klappt nicht" }
    foto(app, "$aus/47_zaehlen_schwer.png")

    // ---- Spielstand bleibt erhalten, Belohnungs-Sticker beim Malen ----
    val neu = Spielwiese(app); neu.ladeStand()
    check(neu.sterne == w.sterne) { "Spielstand nicht gespeichert" }
    tipp(app, app.leistenOrte["Malen"]!!); check(app.modus == 0) { "zurück zum Malen klappt nicht" }
    tipp(app, reiterOrt(3)); tipp(app, reiterOrt(3))
    check(app.stickerSeite == 1) { "zweite Sticker-Seite öffnet nicht" }
    tipp(app, vorlageOrt(0)); check(app.stempelArt == F_STICKER && app.stempelNr == 8) { "Krone nicht wählbar" }
    tipp(app, 500.0, 300.0)
    tipp(app, vorlageOrt(2)); check(app.stempelNr == 10) { "Luftballon nicht wählbar" }
    tipp(app, 800.0, 400.0)
    tipp(app, vorlageOrt(7)); check(app.stempelNr == 10) { "gesperrter Sticker war wählbar" }
    foto(app, "$aus/27_belohnungen.png")
    tipp(app, reiterOrt(3)); check(app.stickerSeite == 0)
}
