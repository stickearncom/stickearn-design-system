import { readdirSync, statSync } from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"

const root = dirname(fileURLToPath(import.meta.url))
const src = resolve(root, "src")

// One entry per public file, so consumers import only what they use.
function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

const entries = Object.fromEntries(
  ["components", "hooks", "lib", "icons"].flatMap((folder) =>
    walk(join(src, folder))
      .filter((file) => /\.(ts|tsx)$/.test(file) && !/\.d\.ts$/.test(file))
      .map((file) => [relative(src, file).replace(/\.(ts|tsx)$/, ""), file]),
  ),
)

// Runtime libraries stay outside the bundle: the consumer installs them once.
const external = [
  /^react(\/.*)?$/,
  /^react-dom(\/.*)?$/,
  /^@base-ui\/react(\/.*)?$/,
  /^@shadcn\/react(\/.*)?$/,
  /^react-day-picker(\/.*)?$/,
  /^recharts(\/.*)?$/,
  /^shiki(\/.*)?$/,
  /^sonner$/,
  /^class-variance-authority$/,
  /^cn(\/.*)?$/,
  /^@stickearn\/tokens(\/.*)?$/,
]

export default defineConfig({
  resolve: {
    alias: [{ find: /^@stickearn\/ui\//, replacement: `${src}/` }],
  },
  build: {
    lib: { entry: entries, formats: ["es"] },
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: false,
    minify: false,
    rollupOptions: {
      external,
      output: { preserveModules: true, preserveModulesRoot: "src", entryFileNames: "[name].js" },
    },
  },
})
