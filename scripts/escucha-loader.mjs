// Cargador común para los scripts de Escucha. Transpila los módulos TS del
// corpus con la misma configuración que la UI, sin imports externos ni
// efectos de navegador. No escribe archivos.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const root = process.cwd();

export function createEscuchaLoader() {
  const cache = new Map();

  function loadModule(relativePath) {
    let normalized = relativePath.endsWith(".ts") ? relativePath : `${relativePath}.ts`;
    if (!fs.existsSync(path.join(root, normalized))) {
      const asIndex = path.posix.join(normalized.replace(/\.ts$/, ""), "index.ts");
      if (fs.existsSync(path.join(root, asIndex))) normalized = asIndex;
    }
    if (cache.has(normalized)) return cache.get(normalized).exports;
    const file = path.join(root, normalized);
    const source = fs.readFileSync(file, "utf8");
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2019,
      },
      fileName: file,
    });
    const cjsModule = { exports: {} };
    cache.set(normalized, cjsModule);
    const localRequire = (specifier) => {
      if (specifier.startsWith(".")) {
        const base = path.posix.normalize(
          path.posix.join(path.posix.dirname(normalized), specifier)
        );
        return loadModule(base);
      }
      return require(specifier);
    };
    new Function("exports", "module", "require", outputText)(
      cjsModule.exports,
      cjsModule,
      localRequire
    );
    return cjsModule.exports;
  }

  return loadModule;
}

export function loadEscuchaModule(relativePath) {
  return createEscuchaLoader()(relativePath);
}
