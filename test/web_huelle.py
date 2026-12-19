# Prüft die Handy-Fassung mit einer nachgestellten Android-Hülle: Sprache, Bildspeicher, Einstellungen, Update.
import sys, json; sys.path.insert(0, "/home/claude/tools")
from seite import *
HUELLE = """
window.rufe = [];
window.ablage = {}; window.werte = {};
window.Android = {
  version: () => '1.0.7', canUpdate: () => true,
  speak: (t, tempo) => { rufe.push('speak:' + tempo + ':' + t); },
  imagesPath: () => 'im Speicher der App auf diesem Handy',
  listImages: () => JSON.stringify(Object.keys(ablage).map((n, i) => ({name: n, time: 1000 + i})).reverse()),
  saveImage: (n, d) => { ablage[n] = d; rufe.push('save:' + n + ':' + d.length); return true; },
  loadImage: (n) => ablage[n] || '',
  getValue: (n) => werte[n] || '', setValue: (n, v) => { werte[n] = v; rufe.push('set:' + n + '=' + v); },
  exit: () => { rufe.push('exit'); },
  checkUpdate: () => { rufe.push('check'); setTimeout(() => farbenUpdate(window.neueVersion || null, null), 50); },
  installUpdate: () => { rufe.push('install'); setTimeout(() => farbenUpdateStand('Lade die neue Version … 50 %', false), 30);
                         setTimeout(() => farbenUpdateStand('Geladen. Bitte jetzt die Installation bestätigen.', true), 90); },
};
"""
with sync_playwright() as p:
    b = starte(p)
    k = b.new_context(viewport={"width": 915, "height": 412}, device_scale_factor=2.625, has_touch=True, is_mobile=True)
    k.add_init_script(HUELLE)
    pg = k.new_page()
    meld = []
    pg.on("pageerror", lambda e: meld.append("FEHLER " + str(e)))
    pg.goto("file:///home/claude/farbenfreunde/build/web/index.html")
    pg.wait_for_timeout(600)
    def pruef(bed, text):
        if not bed: print("FEHLER:", text, meld[:3]); pg.screenshot(path="build/huelle_fehler.png"); b.close(); sys.exit(1)
    def tipp(o): pg.touchscreen.tap(o[0], o[1]); pg.evaluate("farbenTest.zeichne()")
    def ort(n): pg.evaluate("farbenTest.zeichne()"); return pg.evaluate("(n) => farbenTest.leiste(n)", n)
    def fenster(x, y): return pg.evaluate("([x,y]) => farbenTest.imFenster(x,y)", [x, y])
    z = pg.evaluate("farbenTest.zustand()")
    rufe = pg.evaluate("rufe")
    pruef(z["version"] == "1.0.7" and z["breit"], f"Version/Anordnung falsch {z}")
    pruef(any(r.startswith("speak:1:Hallo") for r in rufe), f"Begrüßung nicht gesprochen {rufe}")
    pruef("check" in rufe, "beim Start nicht nach Update gesucht")
    # malen und speichern -> Bild landet in der Hülle
    a = pg.evaluate("farbenTest.blatt(300, 300)"); e = pg.evaluate("farbenTest.blatt(700, 400)")
    pg.mouse.move(*a); pg.mouse.down(); pg.mouse.move(*e, steps=8); pg.mouse.up()
    tipp(ort("Speichern"))
    pruef(pg.evaluate("Object.keys(ablage).length") == 1 and pg.evaluate("farbenTest.zustand()")["bilder"] == 1, "Bild nicht in der Hülle gespeichert")
    tipp(ort("Meine Bilder")); pg.wait_for_timeout(400); pg.evaluate("farbenTest.zeichne()"); pg.screenshot(path="build/huelle_galerie.png")
    tipp(fenster(390, 330)); pg.wait_for_timeout(400)
    pruef(pg.evaluate("farbenTest.zustand()")["overlay"] == 0, "Bild aus der Hülle nicht geladen")
    # Einstellungen: Update suchen (keins), dann eins anbieten und installieren
    pg.evaluate("farbenTest.oeffne(4)")
    knopf = fenster(180 + 652 + 36 + 239, 120 + 480 + 36)
    tipp(knopf); pg.wait_for_timeout(200); pg.evaluate("farbenTest.zeichne()"); pg.screenshot(path="build/huelle_update1.png")
    pg.evaluate("window.neueVersion = '1.0.8'")
    tipp(knopf); pg.wait_for_timeout(200); pg.evaluate("farbenTest.zeichne()"); pg.screenshot(path="build/huelle_update2.png")
    tipp(knopf); pg.wait_for_timeout(300); pg.evaluate("farbenTest.zeichne()"); pg.screenshot(path="build/huelle_update3.png")
    rufe = pg.evaluate("rufe")
    pruef(rufe.count("check") == 3 and "install" in rufe, f"Update-Ablauf stimmt nicht {[r for r in rufe if not r.startswith('speak')]}")
    # Schalter "Kleks spricht: Aus" wird in der Hülle gemerkt
    tipp(fenster(180 + 60 + 438, 120 + 130)); 
    print([r for r in pg.evaluate("rufe") if r.startswith("set:")][:6])
    print("Hüllen-Probelauf ohne Fehler beendet." if not meld else meld[:3])
    b.close()
