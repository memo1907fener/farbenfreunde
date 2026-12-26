# Farbenfreunde

Eine Mal- und Spiele-App für Kinder: bunte Stifte, Formen, Tiere, Welten und Sticker zum Malen,
13 kleine Spiele, und Kleks, der alles vorliest. Es gibt sie für Android (dieses Repository baut die APK)
und für Windows.

## App aufs Handy holen

1. Auf dem Handy die Seite **Releases → latest** dieses Repositorys öffnen.
2. **Farbenfreunde.apk** herunterladen und antippen. Android fragt beim ersten Mal, ob der Browser
   Apps installieren darf – das einmal erlauben.

Spätere Versionen holt sich die App selbst: **Eltern → Einstellungen → Update → „Nach Update suchen“**.
Liegt eine neue Version vor, zeigt der Eltern-Knopf einen roten Punkt.
Dafür muss dieses Repository **öffentlich** sein.

## Drucken

Der Knopf **Drucken** (Druckersymbol) zeigt eine Vorschau und druckt auf zwei Wegen:

- **Bondrucker mit 80-mm-Rolle** (Thermodrucker, ESC/POS): klein quer oder groß längs auf der Rolle.
  Eingestellt wird er unter **Eltern → Einstellungen → Bondrucker einstellen**. Am Handy geht das über Bluetooth
  (vorher in Android koppeln), USB oder Netzwerk (IP-Adresse, Anschluss 9100); unter Windows über einen
  eingerichteten Drucker oder die IP-Adresse.
- **Normaler Drucker**: in Farbe auf A4 über das Druckfenster des Geräts.

## Wie gebaut wird

Jeder Push auf `main` startet den Ablauf **APK bauen** (`.github/workflows/build.yml`). Er baut die APK,
legt sie zusammen mit `version.json` unter der Veröffentlichung `latest` ab und schreibt das Protokoll
in den Zweig `ci-logs`. Die Versionsnummer ist `1.0.<Nummer des Durchlaufs>`.

Signiert wird mit dem Test-Schlüssel in `keystore/` (Kennwort steht in `app/build.gradle`). So lässt sich
jede neue APK über die alte installieren. Der Schlüssel ist öffentlich – für eine Veröffentlichung im
Play Store bräuchte es einen eigenen, geheimen.

## Aufbau

| Ordner | Inhalt |
| --- | --- |
| `kern/` | Die eigentliche App in Kotlin: Malen, Bilder, Spiele, Oberfläche. Gilt für Windows und Android. |
| `web/` | Alles Handy-Eigene: Zeichnen auf einer Canvas-Fläche, Ton, Speicher, Finger. |
| `desktop/` | Alles Windows-Eigene: Fenster, Maus, Sprachausgabe, Drucken. |
| `app/` | Die Android-Hülle (Java): Vollbild-Fenster, Sprachausgabe, Bildspeicher, Updates. |
| `app/src/main/assets/www/` | Die fertig übersetzte App (`farbenfreunde.js`), die in der Hülle läuft. |
| `test/` | Probeläufe für Windows und für die Handy-Fassung im Browser. |

Die Android-App ist eine Hülle um ein eingebettetes Browserfenster (WebView). Darin läuft derselbe
Kotlin-Quelltext wie unter Windows, mit dem Kotlin-Compiler nach JavaScript übersetzt.

**Wichtig:** Wer `kern/` oder `web/` ändert, muss danach `./bauen_web.sh` laufen lassen (braucht den
Kotlin-Compiler 2.1; sein Ordner steht in `KOTLIN_HOME`). Das Skript übersetzt nach JavaScript und legt das
Ergebnis nach `app/src/main/assets/www/`. GitHub übersetzt den Kotlin-Teil nicht selbst, sondern verpackt,
was dort liegt.
