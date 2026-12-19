#!/bin/bash
# Baut die Windows-Fassung (und auf Wunsch den Probelauf):  ./bauen_desktop.sh [test]
cd "$(dirname "$0")"
K=/home/claude/tools/kotlinc/bin/kotlinc
if [ "$1" = "test" ]; then
  timeout 500 $K kern/*.kt desktop/*.kt test/*.kt -include-runtime -d build/test.jar 2>&1 | grep -v "Picked up" | grep -v "^warning" | head -40
else
  timeout 500 $K kern/*.kt desktop/*.kt -include-runtime -d build/Farbenfreunde.jar 2>&1 | grep -v "Picked up" | grep -v "^warning" | head -40
fi
