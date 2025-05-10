import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
const path = fileURLToPath(import.meta.url);
export default defineConfig({
    root: join(dirname(path), "client"),
    plugins: [react()],
});
//# sourceMappingURL=vite.config.js.map