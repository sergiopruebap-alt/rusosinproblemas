import type { NextConfig } from "next";

// Dos salidas:
//  · por defecto, servidor (`.next/standalone`): es la que se usa en local con `npm start`.
//  · con NEXT_OUTPUT=export, sitio estático en `out/` para GitHub Pages, que solo sirve
//    archivos. Allí la app vive en https://<usuario>.github.io/<repositorio>/ y no hay
//    servidor de voz: el cliente lo sabe por NEXT_PUBLIC_STATIC_HOST.
const isExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  output: isExport ? "export" : "standalone",
  ...(isExport
    ? {
        basePath: process.env.NEXT_BASE_PATH || "/rusosinproblemas",
        // Carpetas `ruta/index.html`: no dependen de cómo el host resuelva `ruta.html`.
        trailingSlash: true,
        // Sin la extensión `.ts`, `src/app/api/*/route.ts` no entra en el sitio estático:
        // esas rutas necesitan un servidor que atienda peticiones.
        pageExtensions: ["tsx", "jsx", "js"],
        env: { NEXT_PUBLIC_STATIC_HOST: "1" },
      }
    : {}),
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
