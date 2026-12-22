import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        website: fileURLToPath(new URL("./index.html", import.meta.url)),
        publisher: fileURLToPath(new URL("./publisher/index.html", import.meta.url)),
      },
    },
  },
});
