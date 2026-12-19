// Farbenfreunde (Android/Web) – ein Bild im Speicher: eine unsichtbare Canvas-Fläche.

package fx.awt.image

import fx.awt.Graphics2D

class BufferedImage(val width: Int, val height: Int, val type: Int) {
    val canvas: dynamic = js("document.createElement('canvas')")
    val ctx: dynamic
    private var stift: Graphics2D? = null

    init {
        canvas.width = width
        canvas.height = height
        ctx = canvas.getContext("2d")
        if (type == TYPE_INT_RGB) { ctx.fillStyle = "#000"; ctx.fillRect(0, 0, width, height) }   // wie in Java: deckend schwarz
    }

    /** Ein Zeichner für dieses Bild. Ein noch offener früherer Zeichner wird vorher abgeschlossen. */
    fun createGraphics(): Graphics2D {
        stift?.dispose()
        val g = Graphics2D(ctx)
        stift = g
        return g
    }

    /** Ein einzelner Bildpunkt als Zahl (Deckkraft, Rot, Grün, Blau). */
    fun getRGB(x: Int, y: Int): Int {
        val d = ctx.getImageData(x, y, 1, 1).data
        val r: Int = d[0]; val g: Int = d[1]; val b: Int = d[2]; val a: Int = d[3]
        return (a shl 24) or (r shl 16) or (g shl 8) or b
    }

    companion object {
        const val TYPE_INT_RGB = 1
        const val TYPE_INT_ARGB = 2
    }
}
