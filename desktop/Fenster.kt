// Farbenfreunde – das Windows-Fenster: reicht Zeichnen, Maus und Tasten an die Oberfläche weiter.

import java.awt.Dimension
import java.awt.Graphics
import java.awt.Graphics2D
import java.awt.GraphicsEnvironment
import java.awt.event.ActionEvent
import java.awt.event.MouseAdapter
import java.awt.event.MouseEvent
import java.awt.event.WindowAdapter
import java.awt.event.WindowEvent
import java.awt.image.BufferedImage
import javax.swing.AbstractAction
import javax.swing.JComponent
import javax.swing.JFrame
import javax.swing.JPanel
import javax.swing.KeyStroke
import javax.swing.SwingUtilities

class MalFenster : JPanel(), Gastgeber {
    val app = MalApp(this)

    override val breite get() = width
    override val hoehe get() = height
    override fun neuZeichnen() = repaint()
    override fun neuZeichnen(x: Int, y: Int, b: Int, h: Int) = repaint(x, y, b, h)

    init {
        isOpaque = true
        background = PAPIER
        preferredSize = Dimension(1280, 768)
        val maus = object : MouseAdapter() {
            override fun mousePressed(e: MouseEvent) = app.druck(app.zuX(e.x.toDouble()), app.zuY(e.y.toDouble()))
            override fun mouseDragged(e: MouseEvent) = app.zieh(app.zuX(e.x.toDouble()), app.zuY(e.y.toDouble()))
            override fun mouseReleased(e: MouseEvent) = app.los()
            override fun mouseMoved(e: MouseEvent) = app.bewegt(app.zuX(e.x.toDouble()), app.zuY(e.y.toDouble()))
            override fun mouseExited(e: MouseEvent) = app.bewegt(-1.0, -1.0)
        }
        addMouseListener(maus)
        addMouseMotionListener(maus)
        taste("control Z") { if (app.modus == 0) app.zurueck() }
        taste("control Y") { if (app.modus == 0) app.vor() }
        taste("control S") { if (app.modus == 0) app.speichern() }
        taste("F11") { app.vollbild() }
        taste("ESCAPE") { app.abbrechen() }
    }

    private fun taste(name: String, tun: () -> Unit) {
        getInputMap(JComponent.WHEN_IN_FOCUSED_WINDOW).put(KeyStroke.getKeyStroke(name), name)
        actionMap.put(name, object : AbstractAction() {
            override fun actionPerformed(e: ActionEvent) = tun()
        })
    }

    override fun paintComponent(g: Graphics) {
        val g2 = g.create() as Graphics2D
        app.zeichne(g2, g.clipBounds)
        g2.dispose()
    }
}

fun programmSymbol(): BufferedImage {
    val b = BufferedImage(64, 64, BufferedImage.TYPE_INT_ARGB)
    val g = b.createGraphics()
    schoen(g)
    g.kasten(0, 0, 64, 64, 14, c(0x6C4DF2))
    g.logo(26.0, 32.0, 1.25)
    g.dispose()
    return b
}

fun main() {
    SwingUtilities.invokeLater {
        if ("Segoe UI" in GraphicsEnvironment.getLocalGraphicsEnvironment().availableFontFamilyNames) SCHRIFT = "Segoe UI"
        val feld = MalFenster()
        val fenster = JFrame("Farbenfreunde")
        Plattform.fenster = fenster
        fenster.defaultCloseOperation = JFrame.DO_NOTHING_ON_CLOSE
        fenster.addWindowListener(object : WindowAdapter() {
            override fun windowClosing(e: WindowEvent) = feld.app.beenden()
        })
        fenster.iconImage = programmSymbol()
        fenster.contentPane.add(feld)
        fenster.minimumSize = Dimension(960, 620)
        fenster.pack()
        fenster.setLocationRelativeTo(null)
        fenster.extendedState = JFrame.MAXIMIZED_BOTH
        fenster.isVisible = true
        Sprecher.start()
        feld.app.starteLeben()
        feld.app.begruessen()
    }
}
