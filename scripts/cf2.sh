#!/usr/bin/env bash
set +e
cd /home/z/my-project
OUT=/tmp/cf2.txt
: > "$OUT"
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
sleep 2
npm run dev > /tmp/devcf2.log 2>&1 &
SRV=$!
for i in $(seq 1 40); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null)
  [ "$code" = "200" ] && { echo "ready ${i}s" >> "$OUT"; break; }
  sleep 1
done

ab() { agent-browser "$@" 2>&1; }
ab open http://localhost:3000/ >> "$OUT"
ab set viewport 1280 900 >> "$OUT"
sleep 2

echo "=== localizar NavButton 'Recorrido Libro 2' ===" >> "$OUT"
navref=$(ab snapshot -i 2>&1 | grep -oE 'button "Recorrido Libro 2" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
echo "navref=$navref" >> "$OUT"

echo "=== 1. Clic NavButton ===" >> "$OUT"
[ -n "$navref" ] && ab click "@$navref" >> "$OUT"
sleep 1
echo "--- heading actual ---" >> "$OUT"
ab snapshot -c 2>&1 | grep -oE 'heading "[^"]+"' | head -2 >> "$OUT"
echo "--- ¿capítulos? ---" >> "$OUT"
ab snapshot -i 2>&1 | grep -oiE "Урок [0-9]|Empezar|Repetir|Profesiones|Ciudades|Transporte|Aspectos verbales|Compras|Comida|Viaje" | head -12 >> "$OUT"

echo "=== 2. Clic Empezar (Урок 1) ===" >> "$OUT"
empref=$(ab snapshot -i 2>&1 | grep -oE 'button "Empezar" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
echo "empref=$empref" >> "$OUT"
[ -n "$empref" ] && ab click "@$empref" >> "$OUT"
sleep 1
echo "--- etapa + ejercicio ---" >> "$OUT"
ab snapshot -c 2>&1 | grep -oiE "Escucha y discrimina|Lee y comprende|Reconoce|Drill de gramática|Produce|ejercicio [0-9]/[0-9]|Profesiones y caso instrumental|Прогрессо|Progreso del capítulo" | head -5 >> "$OUT"

echo "=== 3. Responder un item ===" >> "$OUT"
ab snapshot -c 2>&1 | grep -oiE "Escucha y elige|¿Qué palabra|Discrimina|Verdadero o falso|Señala la imagen" | head -2 >> "$OUT"
# opciones: botones con texto ruso (excluyendo nav)
ab snapshot -i 2>&1 | grep -oE 'button "[А-Яа-яЁё][^"]{2,40}"' | head -6 >> "$OUT"
optref=$(ab snapshot -i 2>&1 | grep -oE 'button "[А-Яа-яЁё][^"]{2,40}" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
echo "clic opción $optref" >> "$OUT"
[ -n "$optref" ] && ab click "@$optref" >> "$OUT"
sleep 0.9
echo "--- feedback ---" >> "$OUT"
ab snapshot -i 2>&1 | grep -iE "Continuar|¡Correcto|Revisa" | head -3 >> "$OUT"

echo "=== 4. Continuar → progreso ===" >> "$OUT"
ab click "text:Continuar" >> "$OUT" 2>&1
sleep 0.8
ab snapshot -c 2>&1 | grep -oiE "ejercicio [0-9]/[0-9]" | head -2 >> "$OUT"

echo "=== 5. Errores ===" >> "$OUT"
ab errors 2>&1 | grep -iE "error|exception|cannot|hydrat" | head -5 >> "$OUT"
echo "(fin)" >> "$OUT"
ab close >> "$OUT"
kill -9 $SRV 2>/dev/null
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
echo DONE >> "$OUT"
