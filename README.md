# rusosinproblemas

## Uso en local

`npm run dev` levanta la app con su servidor de voz (`/api/tts`); `npm run build` y `npm start` hacen lo mismo en modo producción.

## Publicación en GitHub Pages

Cada cambio en `main` publica la web en https://sergiopruebap-alt.github.io/rusosinproblemas/ (flujo `.github/workflows/deploy.yml`). GitHub Pages solo sirve archivos, así que ahí se compila el sitio estático con `NEXT_OUTPUT=export` (ver `next.config.ts`) y **no hay servidor de voz**: los botones de audio usan la voz rusa del dispositivo, y «Escucha v3», que exige sus voces propias, no suena en la web.
