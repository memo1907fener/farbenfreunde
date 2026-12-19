#!/bin/bash
# Baut die Handy-Fassung: derselbe Quelltext wie unter Windows, nach JavaScript übersetzt.
#   kern/  gemeinsamer Quelltext (darin wird nur "java.awt" durch "fx.awt" ersetzt)
#   web/   Nachbau der Zeichen-Bausteine und alles Handy-Eigene
# Ergebnis: build/web/ (index.html + farbenfreunde.js); liegt daneben die Android-Hülle, wird es gleich dorthin kopiert.
cd "$(dirname "$0")"
set -e
K=${KOTLIN_HOME:-/home/claude/tools/kotlinc}      # Kotlin-Compiler 2.1 (kotlinc)
W=$PWD/build
rm -rf $W/web-src $W/web-klib $W/web-roh && mkdir -p $W/web-src $W/web
for f in kern/*.kt; do sed 's/java\.awt/fx.awt/g' "$f" > "$W/web-src/$(basename $f)"; done
cp web/*.kt $W/web-src/
timeout 500 $K/bin/kotlinc-js -Xir-produce-klib-dir -libraries $K/lib/kotlin-stdlib-js.klib -ir-output-dir $W/web-klib -ir-output-name farbenfreunde $W/web-src/*.kt 2>&1 | grep -v "Picked up" | grep -v "^warning" | head -${ZEILEN:-40}
[ -d $W/web-klib/default ] || { echo "Übersetzung fehlgeschlagen"; exit 1; }
timeout 500 $K/bin/kotlinc-js -Xir-produce-js -Xinclude=$W/web-klib -libraries $K/lib/kotlin-stdlib-js.klib -ir-output-dir $W/web-roh -ir-output-name farbenfreunde -module-kind plain -target es2015 -Xir-dce 2>&1 | grep -v "Picked up\|^info\|^warning" | head -20
cp $W/web-roh/farbenfreunde.js $W/web/farbenfreunde.js
cp web/index.html $W/web/index.html
if [ -d app/src/main/assets/www ]; then cp $W/web/index.html $W/web/farbenfreunde.js app/src/main/assets/www/; fi
ls -la $W/web/
