// Fails when library or example code contains a hardcoded design value instead of a token.
// "Tokens only" is the main rule of this repository. This script is the check for it.
// Run by `pnpm lint`; run alone with `pnpm check:hardcoded`.
//
// What it flags, in .ts and .tsx files (comments are ignored):
//   hex-color       a hex colour such as #fff or #004d9f
//   color-function  rgb(), rgba(), hsl(), hsla(), hwb(), lab(), lch(), oklab() or oklch()
//   arbitrary-color a Tailwind colour utility with an arbitrary value that is not a token, e.g. bg-[red]
//   arbitrary-size  a Tailwind arbitrary value with a fixed length, e.g. w-[24px] or min-h-[2rem]
//
// What it does NOT catch (read this before you trust it):
//   - inline style objects such as style={{ width: 12 }} (numbers have no unit to match)
//   - raw values in .css files (the token files are the one place values belong)
//   - a wrong token, or a token used in the wrong place
// It proves that nobody typed a raw value. It does not prove the design looks right.
//
// To allow a value on purpose, add an entry to ALLOW below with a reason.
import { readdirSync, readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join, relative } from "node:path"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")

// Folders to scan. The Foundations stories are left out on purpose: they show token values to the reader.
const SCOPES = [
  "packages/ui/src",
  "apps/web/src",
  "apps/storybook/src/components",
  "apps/storybook/src/charts",
  "apps/storybook/src/ai-elements",
  "apps/storybook/src/examples",
]

// Allowed exceptions. A match is allowed when the file path ends with `file` and the offending text contains `text`.
const ALLOW = [
  {
    file: "packages/ui/src/components/chart.tsx",
    text: "stroke='#",
    reason: "Attribute selectors that neutralise Recharts' own default stroke colours (#fff, #ccc). We do not set these colours.",
  },
  {
    file: "packages/ui/src/components/drawer.tsx",
    text: "max-h-[calc(100dvh-3rem)]",
    reason: "Layout limit: viewport height minus a fixed margin, so the drawer never reaches the top edge. 3rem equals spacing 12.",
  },
  {
    file: "packages/ui/src/components/trace.tsx",
    text: "ml-[calc(--spacing(2)-1px)]",
    reason: "A spacing token with a 1px optical correction for the trace line. The base value is a token.",
  },
]

// Values that are fine inside an arbitrary colour utility, for example bg-[Canvas] (CSS system colours) or text-[inherit].
const SAFE_COLOR_VALUES = new Set(["canvas", "canvastext", "currentcolor", "transparent", "inherit", "initial", "unset"])

const COLOR_PREFIXES = "bg|text|border|border-[trblxy]|fill|stroke|ring|outline|shadow|from|via|to|divide|accent|caret|decoration|placeholder"

const RULES = [
  { id: "hex-color", re: /#[0-9a-fA-F]{3,8}\b/g, test: (m) => [3, 4, 6, 8].includes(m[0].length - 1) },
  { id: "color-function", re: /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/g },
  {
    id: "arbitrary-color",
    re: new RegExp(`(?<![\\w-])(?:${COLOR_PREFIXES})-\\[([^\\]]+)\\]`, "g"),
    test: (m) => {
      const value = m[1]
      if (/var\(|^--|^color:|^length:|^url:|^image:/.test(value)) return false // token reference or a typed hint
      if (/^[0-9.]+(px|rem|em|%)?$/.test(value)) return false // sizes are handled by arbitrary-size
      return !SAFE_COLOR_VALUES.has(value.toLowerCase())
    },
  },
  {
    id: "arbitrary-size",
    re: /(?<![\w-])[a-z][a-z0-9-]*-\[([^\]]*\d(?:px|rem|em)[^\]]*)\]/g,
    test: (m) => !/var\(|^--/.test(m[1]),
  },
]

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === "dist" || entry.name === "storybook-static") continue
      yield* walk(full)
    } else if (/\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith(".d.ts")) {
      yield full
    }
  }
}

// Removes /* ... */ blocks and // line comments (not the "//" of a URL), keeping line numbers.
function stripComments(source) {
  const noBlocks = source.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
  return noBlocks
    .split("\n")
    .map((line) => line.replace(/(^|\s)\/\/.*$/, "$1"))
    .join("\n")
}

const errors = []
let scanned = 0
for (const scope of SCOPES) {
  for (const file of walk(join(root, scope))) {
    scanned++
    const rel = relative(root, file).split("\\").join("/")
    const lines = stripComments(readFileSync(file, "utf8")).split("\n")
    lines.forEach((line, index) => {
      for (const rule of RULES) {
        for (const match of line.matchAll(rule.re)) {
          if (rule.test && !rule.test(match)) continue
          const allowed = ALLOW.some((a) => rel.endsWith(a.file) && line.includes(a.text))
          if (allowed) continue
          errors.push(`${rel}:${index + 1}  ${rule.id}  ${match[0]}`)
        }
      }
    })
  }
}

if (errors.length) {
  console.error(`check-hardcoded-values: ${errors.length} hardcoded value(s) found. Use a token instead, or add an entry to ALLOW in scripts/check-hardcoded-values.mjs with a reason.\n`)
  for (const e of errors) console.error("  " + e)
  process.exit(1)
}
console.log(`check-hardcoded-values: ${scanned} files scanned, no hardcoded values.`)
