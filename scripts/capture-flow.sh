#!/usr/bin/env bash
set +e; cd /home/z/my-project
OUT=/tmp/capture.log; : > "$OUT"
for pid in $(pgrep -f next 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
sleep 2
npm run dev > /tmp/devcap.log 2>&1 & SRV=$!
for i in $(seq 1 40); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null)
  [ "$code" = "200" ] && { echo "ready ${i}s" >> "$OUT"; break; }
  sleep 1
done
ab() { agent-browser "$@" 2>&1; }
ab open http://localhost:3000/ >> "$OUT"
ab set viewport 1280 1000 >> "$OUT"
sleep 2

# 1. NavButton Recorrido Libro 2
navref=$(ab snapshot -i 2>&1 | grep -oE 'button "Recorrido Libro 2" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
echo "navref=$navref" >> "$OUT"
ab click "@$navref" >> "$OUT"; sleep 1
ab screenshot --full download/shots/01-lista-capitulos.png >> "$OUT"

# 2. Empezar Урок 1
empref=$(ab snapshot -i 2>&1 | grep -oE 'button "Empezar" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
echo "empref=$empref" >> "$OUT"
ab click "@$empref" >> "$OUT"; sleep 1
ab screenshot --full download/shots/02-capitulo-etapas.png >> "$OUT"

# 3. Responder opción correcta
optref=$(ab snapshot -i 2>&1 | grep -oE 'button "Trabajo como ingeniero\." \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
echo "optref=$optref" >> "$OUT"
ab click "@$optref" >> "$OUT"; sleep 1
ab screenshot --full download/shots/03-feedback-continuar.png >> "$OUT"

# 4. Continuar → siguiente ejercicio
contref=$(ab snapshot -i 2>&1 | grep -oE 'button "Continuar" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
echo "contref=$contref" >> "$OUT"
[ -n "$contref" ] && ab click "@$contref" >> "$OUT"; sleep 1
ab screenshot --full download/shots/04-siguiente-ejercicio.png >> "$OUT"

# 5. Avanzar varios items para mostrar otra etapa (Lee y comprende)
for k in 1 2 3 4 5 6; do
  o=$(ab snapshot -i 2>&1 | grep -oE 'button "(Trabajo como|Soy el|El ingeniero|Trabajo para|Verdadero|Falso|Sí|No)[^"]{0,30}" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
  c=$(ab snapshot -i 2>&1 | grep -oE 'button "Continuar" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
  [ -n "$o" ] && ab click "@$o" >> "$OUT"; sleep 0.6
  [ -n "$c" ] && ab click "@$c" >> "$OUT"; sleep 0.6
done
ab screenshot --full download/shots/05-etapa-lectura.png >> "$OUT"

ab close >> "$OUT"
kill -9 $SRV 2>/dev/null
for pid in $(pgrep -f next 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
echo DONE >> "$OUT"
