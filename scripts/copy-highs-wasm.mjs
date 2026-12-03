// Copia el WebAssembly de HiGHS a public/ para que la demo de turnos lo cargue
// desde el mismo dominio (CSP connect-src 'self'). Corre antes de dev y build.
import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const origen = require.resolve("highs/runtime");
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(raiz, "public", "demos"), { recursive: true });
copyFileSync(origen, join(raiz, "public", "demos", "highs.wasm"));
console.log("highs.wasm copiado a public/demos/");
