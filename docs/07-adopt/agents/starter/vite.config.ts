import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { viteSingleFile } from "vite-plugin-singlefile"

// Builds one self-contained HTML file: React, @stickearn/ui and its CSS are inlined.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: { assetsInlineLimit: 1024 * 1024, cssCodeSplit: false, outDir: "dist" },
})
