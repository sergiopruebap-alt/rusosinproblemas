#!/usr/bin/env bash
set +e
cd /home/z/my-project
OUT=/tmp/cf4.txt
: > "$OUT"
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
sleep 2
npm run dev > /tmp/devcf4.log 2>&1 &
SRV=$!
for i in $(seq 1 40); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null)
  [ "$code" = "200" ] && { echo "ready ${i}s" >> "$OUT"; break; }
  sleep 1
done
ab() { agent-browser "$@" 2>&1; }
ab open http://localhost:3000/ >/dev/null 2>&1
ab set viewport 1280 900 >/dev/null 2>&1
sleep 2
navref=$(ab snapshot -i 2>&1 | grep -oE 'button "Recorrido Libro 2" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
ab click "@$navref" >> "$OUT"; sleep 1
empref=$(ab snapshot -i 2>&1 | grep -oE 'button "Empezar" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
ab click "@$empref" >> "$OUT"; sleep 1

# opción correcta por ref (botón "Trabajo como ingeniero.")
optref=$(ab snapshot -i 2>&1 | grep -oE 'button "Trabajo como ingeniero\." \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
echo "optref=$optref" >> "$OUT"
ab click "@$optref" >> "$OUT"; sleep 0.9

echo "=== ¿feedback (Correcto) + Continuar? ===" >> "$OUT"
ab snapshot -i 2>&1 | grep -iE "Continuar|Correcto|Revisa|instrumental" | head -3 >> "$OUT"

echo "=== clic Continuar por ref ===" >> "$OUT"
contref=$(ab snapshot -i 2>&1 | grep -oE 'button "Continuar" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
echo "contref=$contref" >> "$OUT"
[ -n "$contref" ] && ab click "@$contref" >> "$OUT"; sleep 0.8

echo "=== siguiente: ¿ejercicio 2/N? ===" >> "$OUT"
ab snapshot -c 2>&1 | grep -oiE "ejercicio [0-9]/[0-9]" | head -2 >> "$OUT"

echo "=== errores ===" >> "$OUT"
ab errors 2>&1 | grep -iE "error|exception|cannot|hydrat" | head -5 >> "$OUT"
echo "(fin)" >> "$OUT"
ab close >/dev/null 2>&1
kill -9 $SRV 2>/dev/null
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
echo DONE >> "$OUT"
