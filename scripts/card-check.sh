#!/usr/bin/env bash
set +e
cd /home/z/my-project
OUT=/tmp/card-check.txt
: > "$OUT"

# Matar TODO next por PID
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
sleep 2
echo "next procesos tras kill: $(pgrep -f next | wc -l)" >> "$OUT"

# Borrar caché
rm -rf .next
echo "borrado .next" >> "$OUT"

# Arrancar dev
npm run dev > /tmp/devclean.log 2>&1 &
SRV=$!
echo "server PID=$SRV" >> "$OUT"

# esperar ready
for i in $(seq 1 40); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null)
  if [ "$code" = "200" ]; then echo "ready tras ${i}s" >> "$OUT"; break; fi
  sleep 1
done

echo "=== HTML: ¿contiene la tarjeta? ===" >> "$OUT"
curl -s http://localhost:3000/ 2>/dev/null | grep -oiE "Recorrido del Libro 2|chapter-practice|capítulo a capítulo" | head -3 >> "$OUT"
echo "=== log (últimas líneas) ===" >> "$OUT"
tail -6 /tmp/devclean.log >> "$OUT"

kill -9 $SRV 2>/dev/null
for pid in $(pgrep -f "next" 2>/dev/null); do kill -9 "$pid" 2>/dev/null; done
echo "DONE" >> "$OUT"
