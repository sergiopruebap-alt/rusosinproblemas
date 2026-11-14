#!/usr/bin/env bash
# Test del Recorrido secuencial del Libro 2 (chapter-practice).
# Arranca dev server, espera, prueba en navegador, vuelca resultado a archivo.
set +e
cd /home/z/my-project
OUT=/tmp/chapter-test-out.txt
: > "$OUT"
pkill -9 -f next 2>/dev/null
sleep 1

PORT=3000 npm run dev > /tmp/dev3000.log 2>&1 &
SRV=$!
echo "server PID=$SRV" >> "$OUT"

# esperar readiness (máx 30s)
ready=no
for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null)
  if [ "$code" = "200" ]; then ready=yes; echo "ready tras ${i}s" >> "$OUT"; break; fi
  sleep 1
done
if [ "$ready" != "yes" ]; then
  echo "SERVER NO LISTO. log:" >> "$OUT"
  tail -15 /tmp/dev3000.log >> "$OUT"
  kill -9 $SRV 2>/dev/null
  exit 1
fi

ab() { agent-browser "$@" 2>&1; }

ab open http://localhost:3000/ >> "$OUT"
ab set viewport 1280 900 >> "$OUT"
sleep 1

echo "=== 1. ¿tarjeta Recorrido en home? ===" >> "$OUT"
ab snapshot -i >> "$OUT" 2>&1
ab snapshot -i 2>&1 | grep -iE "Recorrido del Libro 2|capítulo a capítulo" | head -2 >> "$OUT"

# click en la tarjeta destacada (localizar por texto)
echo "=== 2. Clic en tarjeta Recorrido ===" >> "$OUT"
ab click "text:Recorrido del Libro 2" >> "$OUT" 2>&1
sleep 1
echo "--- vista actual (heading) ---" >> "$OUT"
ab snapshot -c 2>&1 | grep -oE 'heading "[^"]+"' | head -2 >> "$OUT"
echo "--- ¿lista de capítulos (Урок 1..7)? ---" >> "$OUT"
ab snapshot -i 2>&1 | grep -oiE "Урок [0-9]|Empezar|Profesiones|Ciudades|Transporte|Aspectos|Compras|Comida|Viaje" | head -10 >> "$OUT"

echo "=== 3. Clic Empezar (Урок 1) ===" >> "$OUT"
ab click "text:Empezar" >> "$OUT" 2>&1
sleep 1
echo "--- etapa actual + primer ejercicio ---" >> "$OUT"
ab snapshot -c 2>&1 | grep -oiE "Escucha y discrimina|Lee y comprende|Reconoce|Drill de gramática|Produce|ejercicio [0-9]/[0-9]" | head -4 >> "$OUT"

echo "=== 4. Responder un item de escucha ===" >> "$OUT"
# buscar botón de opción (texto ruso) y clic
ab snapshot -i 2>&1 | grep -oE 'button "[А-Яа-яЁё][^"]{3,40}"' | head -6 >> "$OUT"
opt=$(ab snapshot -i 2>&1 | grep -oE '@e[0-9]+' | sed -n '2p')
echo "clic opción $opt" >> "$OUT"
[ -n "$opt" ] && ab click "$opt" >> "$OUT" 2>&1
sleep 0.8
echo "--- tras responder: ¿Continuar? ---" >> "$OUT"
ab snapshot -i 2>&1 | grep -iE "Continuar|Correcto|Revisa" | head -3 >> "$OUT"

echo "=== 5. Errores consola ===" >> "$OUT"
ab errors 2>&1 | grep -iE "error|exception|cannot" | head -5 >> "$OUT"
echo "(fin test)" >> "$OUT"

ab close >> "$OUT" 2>&1
kill -9 $SRV 2>/dev/null
echo "DONE" >> "$OUT"
