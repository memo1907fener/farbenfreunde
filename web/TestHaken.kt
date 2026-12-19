// Farbenfreunde (Android/Web) – Griffe für den automatischen Probelauf im Browser.
// Sie hängen als "farbenTest" am Fenster und stören im normalen Betrieb nicht.

import kotlin.random.Random

fun testHaken(app: MalApp, flaeche: Flaeche) {
    val t: dynamic = js("({})")
    /** Ein Punkt der gezeichneten Oberfläche als Fensterpunkt [x, y]. */
    t.punkt = { x: Double, y: Double -> arrayOf(app.fensterX(x), app.fensterY(y)) }
    t.leiste = { name: String -> app.leistenOrte[name]?.let { arrayOf(app.fensterX(it.first), app.fensterY(it.second)) } }
    /** Ein Punkt des Blatts (in Blattmaßen) als Fensterpunkt. */
    t.blatt = { bx: Double, by: Double -> arrayOf(app.fensterX(app.blattX(bx)), app.fensterY(app.blattY(by))) }
    /** Ein Punkt in einem eingeblendeten Fenster als Fensterpunkt. */
    t.imFenster = { x: Double, y: Double -> arrayOf(app.fensterX(800 + (x - 800) * app.fensterMass), app.fensterY(480 + (y - 480) * app.fensterMass)) }
    t.zeichne = { flaeche.zeichneJetzt() }
    t.ruhig = { app.bewegungAn = false; app.sprechen = false; Klang.an = false; app.wiese.zufall = Random(42) }
    t.spielSchritt = { ms: Int -> var rest = ms; while (rest > 0) { app.wiese.tick(33); rest -= 33 }; flaeche.zeichneJetzt() }
    t.zustand = {
        val z: dynamic = js("({})")
        z.modus = app.modus; z.overlay = app.overlay; z.werkzeug = app.werkzeug; z.farbe = app.farbIndex
        z.figuren = app.bild.figuren.size; z.welt = app.bild.welt; z.sterne = app.wiese.sterne
        z.spiel = app.wiese.aktiv?.name ?: ""; z.feier = app.wiese.feierSeit >= 0
        z.bilder = Speicher.bilder().size; z.stempel = app.stempelArt; z.geaendert = app.bild.geaendert
        z.faktor = K; z.breit = app.breit; z.version = Plattform.version; z.ort = Speicher.ort
        z
    }
    /** Farbe des fertigen Bildes an einem Blattpunkt als [rot, grün, blau]. */
    t.farbe = { bx: Double, by: Double ->
        val v = app.bild.flach().getRGB((bx * K).toInt(), (by * K).toInt())
        arrayOf((v shr 16) and 255, (v shr 8) and 255, v and 255)
    }
    /** Angaben zum laufenden Spiel, mit denen der Probelauf es durchspielen kann. */
    t.spiel = {
        val s = app.wiese.aktiv
        val liste = ArrayList<Array<Double>>()
        when (s) {
            is Memory -> for ((i, k) in s.karten.withIndex()) { val f = s.feld(i); liste.add(arrayOf(app.fensterX(f.centerX), app.fensterY(f.centerY), k.motiv.toDouble())) }
            is Zaehlen -> { val f = s.antwortFeld(s.antworten.indexOf(s.anzahl)); liste.add(arrayOf(app.fensterX(f.centerX), app.fensterY(f.centerY))) }
            is Puzzle -> for (teil in s.teile.filter { !it.fest }.reversed())
                liste.add(arrayOf(app.fensterX(teil.x + s.teilB / 2), app.fensterY(teil.y + s.teilH / 2),
                    app.fensterX(s.zielX(teil) + s.teilB / 2), app.fensterY(s.zielY(teil) + s.teilH / 2)))
            is Labyrinth -> { val a = s.mitte(s.hx, s.hy); liste.add(arrayOf(app.fensterX(a.first), app.fensterY(a.second)))
                for (p in s.loesung()) { val m = s.mitte(p.first, p.second); liste.add(arrayOf(app.fensterX(m.first), app.fensterY(m.second))) } }
            else -> {}
        }
        liste.toTypedArray()
    }
    t.oeffne = { n: Int -> app.overlay = n; flaeche.zeichneJetzt() }
    t.menue = { i: Int -> val f = app.wiese.menueFeld(i); arrayOf(app.fensterX(f.centerX), app.fensterY(f.centerY)) }
    js("window").farbenTest = t
}
