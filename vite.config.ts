import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import { dirname, join } from "path";

import { fileURLToPath } from "url";

const path = fileURLToPath(import.meta.url);

export default defineConfig({
  base: "/",
  appType: "custom",
  root: join(dirname(path), "client"),
  plugins: [react()],
});
