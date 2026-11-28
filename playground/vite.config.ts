import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const page = (file: string) => fileURLToPath(new URL(file, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": page("./src") },
  },
  build: {
    // index.html: stock Tailwind, dark follows prefers-color-scheme.
    // class-dark.html: dark follows a .dark class on <html>.
    rolldownOptions: { input: { index: page("./index.html"), classDark: page("./class-dark.html") } },
  },
});
