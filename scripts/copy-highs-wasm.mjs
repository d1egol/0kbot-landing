// Copia HiGHS (JS clásico + WebAssembly) a public/ para que la demo de turnos lo cargue
// desde el mismo dominio (CSP connect-src 'self'). Corre antes de dev y build.
import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const wasm = require.resolve("highs/runtime");
// Build clásico (define el global `Module`): se carga con <script> para que
// webpack no intente empaquetar highs.mjs, que importa node:module.
const js = join(dirname(wasm), "highs.js");
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(raiz, "public", "demos"), { recursive: true });
copyFileSync(wasm, join(raiz, "public", "demos", "highs.wasm"));
copyFileSync(js, join(raiz, "public", "demos", "highs.js"));
console.log("highs.wasm y highs.js copiados a public/demos/");
