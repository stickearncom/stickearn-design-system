import tailwindcss from "@tailwindcss/vite"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"

const root = dirname(fileURLToPath(import.meta.url))

// Compiles src/styles/library.css with Tailwind. The result is scoped afterwards by scripts/scope-css.mjs.
export default defineConfig({
  base: "./",
  plugins: [tailwindcss()],
  build: {
    outDir: "dist",
    emptyOutDir: false,
    cssMinify: false,
    rollupOptions: {
      input: resolve(root, "src/styles/library.css"),
      output: {
        entryFileNames: "assets/css-entry.js",
        assetFileNames: (info) =>
          (info.names ?? []).some((n) => n.endsWith(".css")) ? "styles.raw.css" : "assets/[name]-[hash][extname]",
      },
    },
  },
})
