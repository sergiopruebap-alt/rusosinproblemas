#!/usr/bin/env bash
# Captura los comportamientos corregidos del Recorrido Libro 2.
set +e
cd /home/z/my-project
OUT=/tmp/cap-fixes.log; : > "$OUT"
log(){ echo "$@" >> "$OUT"; }
ab(){ agent-browser "$@" 2>>"$OUT"; }

ab open http://localhost:3000/ >/dev/null 2>&1
ab set viewport 1280 1000 >/dev/null 2>&1
sleep 2

# NavButton "Recorrido Libro 2"
n=$(ab snapshot -i 2>&1 | grep -oE 'button "Recorrido Libro 2" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
log "nav=$n"; ab click "@$n" >/dev/null 2>&1; sleep 1
# Empezar Урок 1
e=$(ab snapshot -i 2>&1 | grep -oE 'button "Empezar" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
log "empezar=$e"; ab click "@$e" >/dev/null 2>&1; sleep 2

# Helper: clic en la primera opción de elección (excluye botones de control)
pick_first_option(){
  ab snapshot -i 2>&1 | grep -oE 'button "[^"]{1,60}" \[ref=e[0-9]+\]' \
    | grep -vE 'Continuar|Capítulos|Empezar|Repetir|Recorrido|Ruta|Teoría|Minijuegos|Lectura|Ejercicios|Mis errores|Guardar|Cargar|Reiniciar|Switch|Cambiar|Subtítulos|Comprobar|Reintentar|Siguiente|Finalizar|Esp|Рус|Escuchar|Hear' \
    | grep -oE 'e[0-9]+' | head -1
}
click_continuar(){
  ab snapshot -i 2>&1 | grep -oE 'button "Continuar" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1
}

# ls1 (translate): responder + continuar
o=$(pick_first_option); log "ls1 opt=$o"; ab click "@$o" >/dev/null 2>&1; sleep 1
c=$(click_continuar); log "ls1 cont=$c"; ab click "@$c" >/dev/null 2>&1; sleep 2

# ls2 (what-heard): responder + continuar
o=$(pick_first_option); log "ls2 opt=$o"; ab click "@$o" >/dev/null 2>&1; sleep 1
c=$(click_continuar); log "ls2 cont=$c"; ab click "@$c" >/dev/null 2>&1; sleep 2

# ls3 (true-false con claimEs): CAPTURAR A (subs del claim)
ab screenshot download/shots/fix-A-truefalse-claim.png >/dev/null 2>&1
log "shot A hecho"
# responder para avanzar
o=$(pick_first_option); log "ls3 opt=$o"; ab click "@$o" >/dev/null 2>&1; sleep 1
c=$(click_continuar); log "ls3 cont=$c"; ab click "@$c" >/dev/null 2>&1; sleep 2

# ls4 (translate): responder + continuar
o=$(pick_first_option); log "ls4 opt=$o"; ab click "@$o" >/dev/null 2>&1; sleep 1
c=$(click_continuar); log "ls4 cont=$c"; ab click "@$c" >/dev/null 2>&1; sleep 2

# rc1 (lectura): CAPTURAR B (ruso, subtítulos OFF)
ab screenshot download/shots/fix-B-lectura-ruso-off.png >/dev/null 2>&1
log "shot B hecho"
# activar subtítulos
s=$(ab snapshot -i 2>&1 | grep -oE 'button "Subtítulos: OFF" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
log "subs=$s"; ab click "@$s" >/dev/null 2>&1; sleep 1
ab screenshot download/shots/fix-C-lectura-ruso-on.png >/dev/null 2>&1
log "shot C hecho"

# Para llegar a picture (Reconoce): completar la lectura (3 preguntas + Comprobar + Continuar)
# elegir primera opción de cada pregunta (3 veces)
for qi in 1 2 3; do
  o=$(ab snapshot -i 2>&1 | grep -oE 'button "[^"]{1,70}" \[ref=e[0-9]+\]' \
      | grep -vE 'Subtítulos|Comprobar|Continuar|Capítulos|Reintentar' \
      | grep -oE 'e[0-9]+' | head -1)
  log "rc1 q$qi opt=$o"; ab click "@$o" >/dev/null 2>&1; sleep 0.5
done
chk=$(ab snapshot -i 2>&1 | grep -oE 'button "Comprobar" \[ref=e[0-9]+\]' | grep -oE 'e[0-9]+' | head -1)
log "comprobar=$chk"; ab click "@$chk" >/dev/null 2>&1; sleep 1
c=$(click_continuar); log "rc1 cont=$c"; ab click "@$c" >/dev/null 2>&1; sleep 2

# Reconoce -> primer item (picture): CAPTURAR D (emoji, palabra oculta)
ab screenshot download/shots/fix-D-picture-palabra-oculta.png >/dev/null 2>&1
log "shot D hecho"
# responder para mostrar la palabra revelada
o=$(ab snapshot -i 2>&1 | grep -oE 'button "[^"]{1,40}" \[ref=e[0-9]+\]' \
    | grep -vE 'Escuchar|Hear|Continuar|Capítulos|Subtítulos' \
    | grep -oE 'e[0-9]+' | head -1)
log "pic opt=$o"; ab click "@$o" >/dev/null 2>&1; sleep 1
ab screenshot download/shots/fix-E-picture-palabra-revelada.png >/dev/null 2>&1
log "shot E hecho"

ab close >/dev/null 2>&1
log "DONE"
echo "--- log ---"; cat "$OUT"
echo "--- capturas ---"; ls -la download/shots/fix-*.png 2>/dev/null
