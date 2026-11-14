#!/usr/bin/env bash
set +e
cd /home/z/my-project
OUT=/tmp/chapter-final.txt
: > "$OUT"
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
sleep 2
rm -rf .next
echo "=== build ===" >> "$OUT"
npm run build >> "$OUT" 2>&1
echo "build exit=$?" >> "$OUT"

npm run start > /tmp/devfin.log 2>&1 &
SRV=$!
for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null)
  [ "$code" = "200" ] && { echo "ready ${i}s" >> "$OUT"; break; }
  sleep 1
done

ab() { agent-browser "$@" 2>&1; }
ab open http://localhost:3000/ >> "$OUT"
ab set viewport 1280 900 >> "$OUT"
sleep 2

echo "=== 1. Clic nav 'Recorrido Libro 2' ===" >> "$OUT"
ab click "text:Recorrido Libro 2" >> "$OUT"
sleep 1
echo "--- heading actual ---" >> "$OUT"
ab snapshot -c 2>&1 | grep -oE 'heading "[^"]+"' | head -2 >> "$OUT"
echo "--- ¿lista de capítulos? ---" >> "$OUT"
ab snapshot -i 2>&1 | grep -oiE "Урок [0-9]|Empezar|Profesiones y caso|Ciudades y biografía|Transporte y verbos|Aspectos verbales|Compras|Comida|Viaje y repaso|Completado" | head -12 >> "$OUT"

echo "=== 2. Clic 'Empezar' (Урок 1) ===" >> "$OUT"
ab click "text:Empezar" >> "$OUT"
sleep 1
echo "--- etapa + ejercicio ---" >> "$OUT"
ab snapshot -c 2>&1 | grep -oiE "Escucha y discrimina|Lee y comprende|Reconoce|Drill de gramática|Produce|ejercicio [0-9]/[0-9]|Profesiones y caso instrumental" | head -4 >> "$OUT"
echo "--- primer item (instrucción) ---" >> "$OUT"
ab snapshot -c 2>&1 | grep -oiE "Escucha y elige|¿Qué palabra|Discrimina|Verdadero o falso" | head -2 >> "$OUT"

echo "=== 3. Responder (clic opción rusa) ===" >> "$OUT"
ab snapshot -i 2>&1 | grep -oE 'button "[А-Яа-яЁё][^"]{2,40}"' | head -5 >> "$OUT"
# clic segundo botón de opción (suele ser una opción)
optref=$(ab snapshot -i 2>&1 | grep -oE '@e[0-9]+' | sed -n '5p')
echo "clic $optref" >> "$OUT"
[ -n "$optref" ] && ab click "$optref" >> "$OUT"
sleep 0.8
echo "--- ¿Continuar / Correcto? ---" >> "$OUT"
ab snapshot -i 2>&1 | grep -iE "Continuar|¡Correcto|Revisa" | head -3 >> "$OUT"

echo "=== 4. Clic Continuar y verificar progreso ===" >> "$OUT"
ab click "text:Continuar" >> "$OUT" 2>&1
sleep 0.8
ab snapshot -c 2>&1 | grep -oiE "ejercicio [0-9]/[0-9]|Escucha y discrimina|Lee y comprende" | head -2 >> "$OUT"

echo "=== 5. Errores consola ===" >> "$OUT"
ab errors 2>&1 | grep -iE "error|exception|cannot|hydrat" | head -5 >> "$OUT"
echo "(fin)" >> "$OUT"

ab close >> "$OUT"
kill -9 $SRV 2>/dev/null
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
echo DONE >> "$OUT"
