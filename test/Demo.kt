// Erzeugt Beispielbilder: alle Tiere groß (Augen offen und zu) und eine Szene der laufenden App.
import java.awt.image.BufferedImage
import java.io.File
import javax.imageio.ImageIO

fun tierBogen(datei: String) {
    val b = BufferedImage(1600, 800, BufferedImage.TYPE_INT_RGB)
    val g = b.createGraphics()
    schoen(g)
    g.color = PAPIER; g.fillRect(0, 0, 1600, 800)
    for (i in TIERE.indices) {
        g.tier(i, 110 + i * 197, 200, 2.5)
        g.tier(i, 110 + i * 197, 590, 2.5, T_ALLES, true)
        g.text(TIERE[i].name, 110 + i * 197, 400, 18, TINTE, true, MITTE)
    }
    g.dispose()
    ImageIO.write(b, "png", File(datei))
}

/** Alle vier Figuren verkleidet, mit allen Hüten, Brillen und Halsschmuck. */
fun kleiderBogen(datei: String) {
    val app = neueApp(); Klang.an = false
    val vk = app.wiese.spiele.filterIsInstance<Verkleiden>().first()
    val b = BufferedImage(1600, 900, BufferedImage.TYPE_INT_RGB)
    val g = b.createGraphics()
    schoen(g)
    g.color = PAPIER; g.fillRect(0, 0, 1600, 900)
    for (i in 0 until 8) {
        vk.modell = i % 4; vk.hutNr = (i * 5 + 1) % 6; vk.brilleNr = if (i == 5) -1 else i % 3; vk.halsNr = (i + 1) % 3
        if (i < 4) vk.hutNr = i
        vk.maleFigur(g, 200.0 + (i % 4) * 400, 250.0 + (i / 4) * 440, 0.82)
    }
    g.dispose()
    ImageIO.write(b, "png", File(datei))
}

/** Alle Zahlenbilder: oben mit Zahlen, unten fertig ausgemalt. */
fun zahlenBogen(datei: String) {
    val b = BufferedImage(1640, 540, BufferedImage.TYPE_INT_RGB)
    val g = b.createGraphics()
    schoen(g)
    g.color = PAPIER; g.fillRect(0, 0, 1640, 540)
    for ((i, v) in (ZAHLEN_LEICHT + ZAHLEN_SCHWER).withIndex()) for (fertig in listOf(false, true)) {
        val felder = v.felder()
        g.lokal(10 + i * 408, 10 + (if (fertig) 265 else 0), 0.0, 0.5) {
            val alt = g.clip
            g.clip(java.awt.geom.Rectangle2D.Double(0.0, 0.0, 800.0, 500.0))
            for (f in felder) g.form(f.form, if (fertig) v.farben[f.nummer - 1].second else WEISS, TINTE, 3f)
            if (!fertig) for (f in felder) { g.kreis(f.zx, f.zy - 9, 17, c(0xFFFFFF, 215)); g.text(f.nummer.toString(), f.zx, f.zy, 26, c(0x55506B), true, MITTE) }
            v.deko(g)
            g.clip = alt
            g.kasten(0, 0, 800, 500, 0, null, TINTE, 4f)
        }
    }
    g.dispose()
    ImageIO.write(b, "png", File(datei))
}

fun main(args: Array<String>) {
    val aus = args.getOrElse(0) { "." }
    tierBogen("$aus/tiere.png")
    zahlenBogen("$aus/zahlen.png")
    kleiderBogen("$aus/kleider.png")
    val app = neueApp()
    Klang.an = false; app.bewegungAn = false
    app.setSize(1600, 960)
    frisch(app)
    tipp(app, reiterOrt(2)); tipp(app, vorlageOrt(1))                               // Wiese
    tipp(app, reiterOrt(1)); tipp(app, vorlageOrt(0)); tipp(app, 1010.0, 520.0)     // Katze
    tipp(app, vorlageOrt(5)); tipp(app, 520.0, 560.0)                               // Hase
    tipp(app, vorlageOrt(1)); strichzug(app, listOf(770.0 to 600.0, 800.0 to 640.0)) // Hund, kleiner
    werkzeug(app, W_FUELLEIMER)
    tipp(app, farbOrt(1)); tipp(app, 1010.0, 580.0); tipp(app, 1010.0, 470.0); tipp(app, 1112.0, 560.0)
    tipp(app, 955.0, 415.0); tipp(app, 1065.0, 415.0)
    tipp(app, farbOrt(9)); tipp(app, 770.0, 640.0); tipp(app, 738.0, 580.0); tipp(app, 802.0, 580.0)
    tipp(app, farbOrt(0)); tipp(app, 770.0, 608.0)
    tipp(app, farbOrt(8)); tipp(app, 494.0, 462.0); tipp(app, 546.0, 462.0)
    werkzeug(app, W_MUSTER); werkzeug(app, W_MUSTER); werkzeug(app, W_MUSTER)       // Pfoten
    tipp(app, farbOrt(9)); tipp(app, dickeOrt(0))
    strichzug(app, (0..50).map { 300.0 + it * 7.0 to 730.0 - 30 * Math.sin(it / 9.0) })
    tipp(app, SPIEGEL_ORT)
    werkzeug(app, 5); tipp(app, dickeOrt(2))
    strichzug(app, (0..50).map { 330.0 + it * 5.0 to 330.0 - 150 * Math.sin(it / 50.0 * Math.PI / 2 * 1.1) })
    werkzeug(app, 6); tipp(app, farbOrt(2)); tipp(app, dickeOrt(1))
    strichzug(app, (0..40).map { 420.0 + it * 4.0 to 180.0 + 20 * Math.sin(it / 5.0) })
    tipp(app, SPIEGEL_ORT); tipp(app, SPIEGEL_ORT)
    werkzeug(app, W_HAND); tipp(app, 1010.0, 520.0)
    foto(app, "$aus/Farbenfreunde-Vorschau.png")
    System.exit(0)
}
