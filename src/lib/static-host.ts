// Cierto cuando la app se compiló para un hosting solo estático (GitHub Pages): allí no
// existe el servidor de voz `/api/tts`. Lo fija next.config.ts en el modo de exportación.
export const STATIC_HOST = process.env.NEXT_PUBLIC_STATIC_HOST === "1";
