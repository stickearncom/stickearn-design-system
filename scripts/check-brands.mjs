// Checks every brand in packages/tokens/brands/<name>/brand.css against the brand contract
// (packages/tokens/brand-contract.json). Rules and reasons: docs/02-design/BRANDS.md.
//
// For each brand it checks:
//  - scope: the light block uses [data-brand="<name>"], the dark block uses
//    `.dark [data-brand="<name>"]` and `[data-brand="<name>"].dark`
//  - completeness: every token the contract requires (by class, from token-classification.json) is set,
//    in light mode and, for semantic colours, in dark mode
//  - contrast, light and dark: text pairs need 4.5:1, control borders and focus rings need 3:1 (WCAG AA)
// Colours must be plain hex (or a var() that leads to one). A pair with any other value is listed as
// "not checked" so it is never skipped silently.
// Run with --list to print every checked pair, closest to its limit first.
// It does not check: charts and other graphics, colour-mix or transparent colours, hover states other than
// the primary one, or whether the design looks right.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { loadBrands } from "./lib/token-css.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const tokensDir = path.join(root, "packages/tokens")
const read = (f) => JSON.parse(fs.readFileSync(path.join(tokensDir, f), "utf8"))
const classification = read("token-classification.json")
const contract = read("brand-contract.json")

function hexToRgb(v) {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v)
  if (!m) return null
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1]
  const n = parseInt(h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const lum = ([r, g, b]) => {
  const ch = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)
}
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
/** Resolve a value to an RGB triple through var() references, or null. */
function colour(name, vars, depth = 0) {
  const v = vars.get(name)
  if (v === undefined || depth > 5) return null
  const ref = /^var\((--[\w-]+)\)$/.exec(v)
  return ref ? colour(ref[1], vars, depth + 1) : hexToRgb(v)
}

const brands = loadBrands(tokensDir)
const errors = []
const notChecked = []
const lines = []
const all = [] // every pair that was checked, for --list
if (!brands.length) errors.push("no brand found in packages/tokens/brands")

const byClass = (cls) => Object.entries(classification.tokens).filter(([, e]) => cls.includes(e.class)).map(([n]) => n)

for (const b of brands) {
  const tag = `brand "${b.name}"`
  const sel = (blocks) => blocks.flatMap((r) => r.selector.split(",").map((x) => x.trim()))
  const scope = `[data-brand="${b.name}"]`
  if (!sel(b.light).includes(scope)) errors.push(`${tag}: the light block must have the selector ${scope}`)
  if (!sel(b.dark).includes(`.dark ${scope}`)) errors.push(`${tag}: the dark block must have the selector .dark ${scope}`)
  if (!sel(b.dark).includes(`${scope}.dark`)) errors.push(`${tag}: the dark block must have the selector ${scope}.dark`)

  let required = 0
  for (const n of byClass(contract.required.light)) {
    required++
    if (!b.lightVars.has(n)) errors.push(`${tag}: missing ${n} (${classification.tokens[n].class})`)
  }
  for (const n of byClass(contract.required.dark)) {
    required++
    if (!b.darkVars.has(n)) errors.push(`${tag}: missing ${n} in the dark block`)
  }

  const modes = { light: b.lightVars, dark: new Map([...b.lightVars, ...b.darkVars]) }
  let checked = 0
  let lowest = null
  for (const [mode, vars] of Object.entries(modes)) {
    for (const p of contract.contrast) {
      const min = contract.minimumRatio[p.kind]
      for (const on of p.on) {
        const fg = colour(p.fg, vars)
        const bg = colour(on, vars)
        const label = `${p.fg} on ${on} (${mode})`
        if (!vars.has(p.fg) || !vars.has(on)) continue // reported as missing above
        if (!fg || !bg) { notChecked.push(`${tag}: ${label}`); continue }
        checked++
        const r = ratio(fg, bg)
        all.push({ r, min, text: `${tag}: ${label}` })
        if (!lowest || r / min < lowest.r / lowest.min) lowest = { r, min, label }
        if (r < min) errors.push(`${tag}: ${label} is ${r.toFixed(2)}:1, needs ${min}:1`)
      }
    }
  }
  lines.push(`${tag}: ${required} required tokens, ${checked} contrast pairs` + (lowest ? ` (closest to its limit: ${lowest.label}, ${lowest.r.toFixed(2)}:1 for ${lowest.min}:1)` : ""))
}

if (process.argv.includes("--list")) {
  for (const a of all.sort((x, y) => x.r / x.min - y.r / y.min)) console.log(`${a.r.toFixed(2).padStart(6)}:1 (needs ${a.min}) ${a.text}`)
}
if (errors.length) {
  console.error(`check-brands: ${errors.length} problem(s)`)
  for (const e of errors) console.error("  " + e)
  process.exit(1)
}
for (const l of lines) console.log("check-brands: " + l)
if (notChecked.length) {
  console.log(`check-brands: ${notChecked.length} pair(s) not checked (not a plain colour):`)
  for (const n of notChecked) console.log("  " + n)
}
