// Probelauf für den Bondruck: ein nachgestellter Netzwerk-Drucker nimmt den Druck an, und was er
// empfängt, wird wie in einem echten Bondrucker entschlüsselt und mit der Vorschau verglichen.

import java.awt.image.BufferedImage
import java.io.File
import java.net.ServerSocket
import javax.imageio.ImageIO

/** Liest ESC/POS streng: jedes unbekannte oder abgeschnittene Kommando ist ein Fehler. */
fun entschluessele(d: ByteArray): Bon {
    fun u(i: Int) = d[i].toInt() and 255
    val punkte = ArrayList<Boolean>()
    var i = 0; var breite = 0; var geschnitten = false
    while (i < d.size) {
        check(!geschnitten) { "Daten nach dem Abschneiden" }
        when {
            u(i) == 0x1B && u(i + 1) == 0x40 -> i += 2
            u(i) == 0x1B && u(i + 1) == 0x64 -> i += 3
            u(i) == 0x1D && u(i + 1) == 0x56 && u(i + 2) == 66 -> { i += 4; geschnitten = true }
            u(i) == 0x1D && u(i + 1) == 0x76 && u(i + 2) == 0x30 -> {
                val b = u(i + 4) + 256 * u(i + 5); val h = u(i + 6) + 256 * u(i + 7)
                breite = b * 8; i += 8
                for (n in 0 until b * h) { val v = u(i + n); for (bit in 7 downTo 0) punkte.add((v shr bit) and 1 == 1) }
                i += b * h
            }
            else -> error("unbekanntes Druckkommando bei $i: ${u(i)}")
        }
    }
    check(i == d.size && geschnitten) { "Druckdaten unvollständig" }
    return Bon(breite, punkte.size / breite, punkte.toBooleanArray())
}

fun bonTest(app: MalApp, aus: String) {
    val server = ServerSocket(0)
    Speicher.setzeWert("bondrucker", "net|127.0.0.1:${server.localPort}")
    app.setSize(1600, 960); app.overlay = 0; frisch(app)
    tipp(app, app.leistenOrte["Drucken"]!!); check(app.overlay == 5) { "Druckfenster nicht offen" }
    foto(app, "$aus/30_drucken_gross.png")
    for (gross in listOf(true, false)) {
        if (!gross) { tipp(app, 250 + 510 + 520 - 192 + 48.0, 120 + 130.0); foto(app, "$aus/31_drucken_klein.png") }
        var empfangen = ByteArray(0)
        val drucker = Thread { server.accept().use { empfangen = it.getInputStream().readBytes() } }.apply { start() }
        tipp(app, 250 + 510 + 260.0, 120 + 356.0)
        drucker.join(8000)
        check(empfangen.isNotEmpty()) { "beim Drucker kam nichts an" }
        val soll = bonBild(app.bild.flach(), gross)
        val ist = entschluessele(empfangen)
        check(ist.breite == 576 && ist.hoehe == (if (gross) 918 else 361)) { "Bon hat falsche Größe ${ist.breite} x ${ist.hoehe}" }
        check(ist.punkte.contentEquals(soll.punkte)) { "gedruckter Bon weicht von der Vorschau ab" }
        ImageIO.write(bonVorschau(ist), "png", File("$aus/3${if (gross) 2 else 3}_bon.png"))
        Thread.sleep(900); javax.swing.SwingUtilities.invokeAndWait {}; frisch(app)
    }
    foto(app, "$aus/34_gedruckt.png")
    // Drucker aus: es kommt eine verständliche Meldung, nichts bleibt hängen
    server.close()
    tipp(app, 250 + 510 + 260.0, 120 + 356.0); Thread.sleep(700); javax.swing.SwingUtilities.invokeAndWait {}
    foto(app, "$aus/35_drucker_aus.png")
    // Ausrichtung: links oben schwarz -> bei "Groß" (gedreht) rechts oben
    val b = BufferedImage(1116, 700, BufferedImage.TYPE_INT_RGB)
    b.createGraphics().apply { color = java.awt.Color.WHITE; fillRect(0, 0, 1116, 700); color = java.awt.Color.BLACK; fillRect(0, 0, 200, 100); dispose() }
    val g = bonBild(b, true); val k = bonBild(b, false)
    check(g.punkte[10 * 576 + 570] && !g.punkte[10 * 576 + 5]) { "gedrehter Bon ist gespiegelt" }
    check(k.punkte[10 * 576 + 5] && !k.punkte[10 * 576 + 570]) { "kleiner Bon ist gespiegelt" }
    Speicher.setzeWert("bondrucker", ""); app.overlay = 5; frisch(app); foto(app, "$aus/36_ohne_drucker.png")
    app.overlay = 4; frisch(app); foto(app, "$aus/37_einstellungen.png"); app.overlay = 0; frisch(app)
}
