#!/usr/bin/env bash
set +e
cd /home/z/my-project
OUT=/tmp/prod-check.txt
: > "$OUT"
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
sleep 2
rm -rf .next node_modules/.cache
echo "=== build ===" >> "$OUT"
npm run build >> "$OUT" 2>&1
echo "build exit=$?" >> "$OUT"

echo "=== start prod server ===" >> "$OUT"
npm run start > /tmp/devprod.log 2>&1 &
SRV=$!
for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null)
  [ "$code" = "200" ] && { echo "ready ${i}s" >> "$OUT"; break; }
  sleep 1
done

echo "=== HTML: ¿Recorrido? ¿Ortografía(stale)? ===" >> "$OUT"
curl -s http://localhost:3000/ 2>/dev/null | grep -oiE "Recorrido del Libro 2|chapter-practice|Ortografía|Formar Preguntas" | sort | uniq -c >> "$OUT"

echo "=== Browser: región Minijuegos + tarjeta ===" >> "$OUT"
agent-browser open http://localhost:3000/ >/dev/null 2>&1
agent-browser set viewport 1280 900 >/dev/null 2>&1
sleep 2
agent-browser snapshot -i 2>&1 | sed -n '/Minijuegos"/,/Lectura"/p' | head -28 >> "$OUT"
agent-browser snapshot -i 2>&1 | grep -iE "Recorrido del Libro 2|A2 · secuencial" | head -2 >> "$OUT"
agent-browser errors 2>&1 | grep -iE "error|exception" | head -3 >> "$OUT"

agent-browser close >/dev/null 2>&1
kill -9 $SRV 2>/dev/null
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
echo "DONE" >> "$OUT"
