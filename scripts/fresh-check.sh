#!/usr/bin/env bash
set +e
cd /home/z/my-project
OUT=/tmp/fresh-check.txt
: > "$OUT"
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
sleep 2
rm -rf .next
npm run dev > /tmp/devfresh.log 2>&1 &
SRV=$!
for i in $(seq 1 40); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null)
  [ "$code" = "200" ] && { echo "ready ${i}s" >> "$OUT"; break; }
  sleep 1
done

echo "=== HTML SSR: ¿Minijuegos? ¿Recorrido? ¿Pares? ===" >> "$OUT"
curl -s http://localhost:3000/ 2>/dev/null | grep -oiE "Minijuegos|Recorrido del Libro 2|Pares НСВ|Verbos de movimiento|chapter-practice" | sort | uniq -c >> "$OUT"

echo "=== Browser (hidratado): región Minijuegos ===" >> "$OUT"
agent-browser open http://localhost:3000/ >/dev/null 2>&1
agent-browser set viewport 1280 900 >/dev/null 2>&1
sleep 2
agent-browser snapshot -i 2>&1 | sed -n '/Minijuegos"/,/Lectura"/p' | head -30 >> "$OUT"

echo "=== ¿tarjeta Recorrido en DOM? ===" >> "$OUT"
agent-browser snapshot -i 2>&1 | grep -iE "Recorrido del Libro 2|capítulo a capítulo|A2 · secuencial" | head -3 >> "$OUT"

echo "=== errores consola ===" >> "$OUT"
agent-browser errors 2>&1 | grep -iE "error|exception|hydrat" | head -5 >> "$OUT"

agent-browser close >/dev/null 2>&1
kill -9 $SRV 2>/dev/null
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
echo "DONE" >> "$OUT"
