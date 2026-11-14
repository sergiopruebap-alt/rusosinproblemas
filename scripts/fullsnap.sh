#!/usr/bin/env bash
set +e
cd /home/z/my-project
OUT=/tmp/fullsnap.txt
: > "$OUT"
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
sleep 2
npm run start > /tmp/devp2.log 2>&1 &
SRV=$!
for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null)
  [ "$code" = "200" ] && { echo "ready ${i}s" >> "$OUT"; break; }
  sleep 1
done
agent-browser open http://localhost:3000/ >/dev/null 2>&1
agent-browser set viewport 1280 900 >/dev/null 2>&1
sleep 2
echo "=== FULL snapshot (textos principales) ===" >> "$OUT"
agent-browser snapshot -c 2>&1 | grep -oE 'heading "[^"]+"|StaticText "[^"]{4,60}"' | head -60 >> "$OUT"
echo "=== buscar tarjeta / hero / secciones HomeView ===" >> "$OUT"
agent-browser snapshot -i 2>&1 | grep -iE "Recorrido|capítulo a capítulo|A2 · secuencial|Русский без problemas|Ruta de aprendizaje|Frases destacadas|Progreso SRS" | head -8 >> "$OUT"
agent-browser close >/dev/null 2>&1
kill -9 $SRV 2>/dev/null
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
echo DONE >> "$OUT"
