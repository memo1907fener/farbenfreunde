# Probelauf der Handy-Fassung im Browser: bedient die App mit Maus bzw. Finger und prüft die Ergebnisse.
#   python3 test/web_test.py <Breite> <Höhe> <Pixeldichte> <Ordner für Bilder> [finger]
import sys, json, math, os; sys.path.insert(0, "/home/claude/tools")
from seite import *
breite, hoehe, dpr, aus = int(sys.argv[1]), int(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
finger = len(sys.argv) > 5
os.makedirs(aus, exist_ok=True)
MX, MY, BLATT_B, BLATT_H = 232, 100, 1116, 700
def werkzeug_ort(w): return "w%d" % w
def farb_ort(i): return "f%d" % i
def dicke_ort(i): return "d%d" % i
def reiter_ort(i): return "r%d" % i
def vorlage_ort(i): return "v%d" % i
SPIEGEL = "spiegel"

with sync_playwright() as p:
    b = starte(p)
    k = b.new_context(viewport={"width": breite, "height": hoehe}, device_scale_factor=dpr, has_touch=finger, is_mobile=finger)
    pg = k.new_page()
    meld = []
    pg.on("console", lambda m: meld.append(m.type + ": " + m.text))
    pg.on("pageerror", lambda e: meld.append("FEHLER " + str(e)))
    pg.goto("file:///home/claude/farbenfreunde/build/web/index.html")
    pg.wait_for_timeout(600)
    pg.evaluate("farbenTest.ruhig()")

    # Punkte: Name eines Bedienteils, Punkt auf dem Blatt (wie am Rechner: Blatt beginnt bei 232/100) oder roh
    def fp(x, y): return pg.evaluate("([x,y]) => farbenTest.blatt(x,y)", [x - MX, y - MY])
    def klassisch(x, y): return pg.evaluate("([x,y]) => farbenTest.punkt(x,y)", [x, y])
    def tipp(o, roh=False):
        if isinstance(o, str): pg.evaluate("farbenTest.zeichne()"); o = leiste(o); roh = True
        x, y = o if roh else fp(*o)
        if finger: pg.touchscreen.tap(x, y)
        else: pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.up()
    def zug(punkte, roh=False):
        ps = punkte if roh else [fp(*q) for q in punkte]
        pg.mouse.move(*ps[0]); pg.mouse.down()
        for q in ps[1:]: pg.mouse.move(*q)
        pg.mouse.up()
    def linie(x1, y1, x2, y2, n=20): return [(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n) for i in range(n + 1)]
    def welle(x0, y, l, h): return [(x0 + l * i / 60, y + h * math.sin(i / 6)) for i in range(61)]
    def z(): return pg.evaluate("farbenTest.zustand()")
    def farbe(vx, vy): return pg.evaluate("([x,y]) => farbenTest.farbe(x,y)", [vx - MX, vy - MY])
    def aehnlich(a, c): return sum(abs(a[i] - c[i]) for i in range(3)) < 45
    def foto(name): pg.evaluate("farbenTest.zeichne()"); pg.screenshot(path=f"{aus}/{name}.png")
    def pruef(bed, text):
        if not bed: print("FEHLER:", text); foto("fehler"); [print(m[:300]) for m in meld[:6]]; b.close(); sys.exit(1)
    def leiste(name):
        o = pg.evaluate("(n) => farbenTest.leiste(n)", name)
        pruef(o is not None, "Bedienteil fehlt: " + name); return o
    ROT, ORANGE, LILA = [229, 57, 53], [251, 140, 0], [142, 68, 173]

    # ---- alle Stifte ----
    farben = {0: 0, 1: 6, 2: 2, 3: 4, 4: 5, 5: 0, 6: 8, 10: 0, 9: 7}
    for n, w in enumerate([0, 1, 2, 3, 4, 5, 6, 10, 9]):
        tipp(werkzeug_ort(w)); pruef(z()["werkzeug"] == w, f"Werkzeug {w} nicht gewählt")
        tipp(farb_ort(farben[w])); tipp(dicke_ort(2 if n < 4 else 1))
        zug(welle(290, 150 + n * 70, 440, 16))
    foto("w1_stifte")
    # ---- Kaleidoskop ----
    tipp(leiste("Neu"), roh=True)
    tipp(SPIEGEL); tipp(SPIEGEL)
    tipp(werkzeug_ort(5)); tipp(dicke_ort(1))
    zug([(800 + i * 3.2, 440 - 90 * math.sin(i / 13) - i * 0.6) for i in range(81)])
    tipp(werkzeug_ort(10)); tipp(farb_ort(0)); zug(linie(860, 400, 1000, 330))
    foto("w2_kaleidoskop")
    tipp(SPIEGEL); tipp(leiste("Neu"), roh=True)
    # ---- Welt, Katze, Füllen, Hand ----
    tipp(reiter_ort(2)); tipp(vorlage_ort(1)); pruef(z()["welt"] == 1, "Welt nicht gesetzt")
    tipp(reiter_ort(1)); tipp(vorlage_ort(0)); tipp((600, 480)); pruef(z()["figuren"] == 1, "Katze fehlt")
    tipp(werkzeug_ort(7)); tipp(farb_ort(1)); tipp((600, 540))
    pruef(aehnlich(farbe(600, 540), ORANGE), f"Füllen auf der Figur klappt nicht {farbe(600, 540)}")
    pruef(not aehnlich(farbe(600, 420), ORANGE), "Füllung ist in den Kopf gelaufen")
    tipp(farb_ort(7)); tipp((300, 150)); pruef(aehnlich(farbe(300, 150), LILA), f"Papier füllen klappt nicht {farbe(300, 150)}")
    tipp(werkzeug_ort(0)); tipp(farb_ort(0)); tipp(dicke_ort(3)); zug(linie(590, 425, 900, 425))
    pruef(aehnlich(farbe(600, 425), ROT), "Strich auf der Figur fehlt")
    pruef(not aehnlich(farbe(850, 425), ROT), "Strich ist über den Rand der Figur gelaufen")
    tipp(werkzeug_ort(11)); zug(linie(600, 480, 1000, 400))
    pruef(aehnlich(farbe(1000, 460), ORANGE), "Bemalung ist nicht mitgewandert")
    tipp(reiter_ort(3)); tipp(vorlage_ort(4)); tipp((420, 600))
    tipp(reiter_ort(1)); tipp(vorlage_ort(1)); tipp((700, 620))
    tipp(werkzeug_ort(11)); tipp((1000, 400))
    foto("w3_figuren")
    # ---- Speichern, Galerie, Laden ----
    vorher = z()["bilder"]; pg.wait_for_timeout(1100)
    tipp(leiste("Speichern"), roh=True); pruef(z()["bilder"] == vorher + 1, "nicht gespeichert")
    tipp(leiste("Meine Bilder"), roh=True); pruef(z()["overlay"] == 1, "Galerie nicht offen")
    pg.wait_for_timeout(400); foto("w4_galerie")
    tipp(pg.evaluate("farbenTest.imFenster(390, 330)"), roh=True); pg.wait_for_timeout(400)
    pruef(z()["overlay"] == 0 and z()["figuren"] == 0, "Bild nicht geladen")
    pruef(aehnlich(farbe(300, 150), LILA), "geladenes Bild stimmt nicht")
    # ---- Einstellungen ----
    pg.evaluate("farbenTest.oeffne(4)"); foto("w5_einstellungen"); pg.evaluate("farbenTest.oeffne(0)")
    # ---- Spiele: Memory, Labyrinth, Puzzle ----
    tipp(leiste("Spiele"), roh=True); pruef(z()["modus"] == 1, "Spielewiese nicht offen")
    foto("w6_spielewiese")
    tipp(pg.evaluate("farbenTest.menue(0)"), roh=True); pruef(z()["spiel"] == "Tier-Memory", "Memory startet nicht")
    karten = pg.evaluate("farbenTest.spiel()")
    for motiv in sorted(set(c[2] for c in karten)):
        for c in [c for c in karten if c[2] == motiv]: tipp((c[0], c[1]), roh=True); pg.evaluate("farbenTest.spielSchritt(300)")
        if motiv == sorted(set(c[2] for c in karten))[2]: foto("w7_memory")
    pg.evaluate("farbenTest.spielSchritt(2600)")
    pruef(z()["feier"] and z()["sterne"] == 1, f"Memory: keine Feier {z()}")
    foto("w8_feier")
    tipp(klassisch(945, 613), roh=True); pruef(z()["spiel"] == "", "zurück zur Spielewiese klappt nicht")
    tipp(pg.evaluate("farbenTest.menue(11)"), roh=True); pruef(z()["spiel"] == "Labyrinth", "Labyrinth startet nicht")
    weg = pg.evaluate("farbenTest.spiel()")
    zug([(q[0], q[1]) for q in weg[: len(weg) // 2]], roh=True); foto("w9_labyrinth")
    zug([(q[0], q[1]) for q in pg.evaluate("farbenTest.spiel()")], roh=True)
    pg.evaluate("farbenTest.spielSchritt(1900)"); pruef(z()["feier"] and z()["sterne"] == 2, "Labyrinth nicht geschafft")
    tipp(klassisch(945, 613), roh=True)
    tipp(pg.evaluate("farbenTest.menue(3)"), roh=True); pg.wait_for_timeout(500); foto("w10_puzzle_wahl")
    tipp(klassisch(16 + 62 + 170, 100 + 150 + 100), roh=True); teile = pg.evaluate("farbenTest.spiel()"); pruef(len(teile) == 4, "Puzzle startet nicht")
    while True:
        teile = pg.evaluate("farbenTest.spiel()")
        if not teile: break
        t = teile[0]; zug(linie(t[0], t[1], t[2], t[3], 8), roh=True)
        if len(teile) == 3: foto("w11_puzzle")
    pg.evaluate("farbenTest.spielSchritt(1300)"); pruef(z()["feier"] and z()["sterne"] == 3, "Puzzle nicht geschafft")
    tipp(leiste("Malen"), roh=True); pruef(z()["modus"] == 0, "zurück zum Malen klappt nicht")
    foto("w12_ende")
    fehler = [m for m in meld if m.startswith("FEHLER") or m.startswith("error")]
    print("Web-Probelauf ohne Fehler beendet." if not fehler else "Meldungen: " + " | ".join(fehler[:5])[:900])
    b.close()
