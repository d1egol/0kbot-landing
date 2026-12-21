import { defineConfig } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig([
  // Copias generadas de HiGHS (scripts/copy-highs-wasm.mjs); no son código del repo.
  { ignores: ["public/demos/**", "public/archivos-taller/**"] },
  {
    extends: [...nextCoreWebVitals],
  },
]);