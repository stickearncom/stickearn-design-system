// Checks that every token set in packages/tokens is classified in packages/tokens/token-classification.json
// (palette, semantic colour, axis, constant, ...) and that each one is set in the right file.
// Why: a brand can only change brand values. A token in the wrong file, or with no class, breaks that.
// Rules and reasons: docs/02-design/TOKEN-CLASSIFICATION.md.
//
// Files read:
//   packages/tokens/theme.css                shared. May set only `constant` and `derived` tokens.
//   packages/tokens/brands/*/brand.css       one per brand. May set every other class, never `constant` or `derived`.
// It checks:
//  - every variable that is set has a class, and no class entry points to a variable that is set nowhere
//  - every class name is defined
//  - each variable is set in the right kind of file (see above)
//  - in a brand file, every semantic-color variable also exists in the dark block, the dark block has
//    no unknown variable, and palette variables are not redefined there
//  - every @theme inline variable matches a pattern, and every alias points to a classified variable
//  - planned `next` names do not collide with existing or other planned names
// It does not check that a brand sets every token (that is `check:brands`), token values, contrast,
// or whether components use a token correctly.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { loadBrands, rules } from "./lib/token-css.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const tokensDir = path.join(root, "packages/tokens")
const data = JSON.parse(fs.readFileSync(path.join(tokensDir, "token-classification.json"), "utf8"))
const errors = []

const classes = new Set([...Object.keys(data.classes), "alias"])
const setIn = new Map() // variable -> list of "shared" | brand name
const brandInfo = []

// shared file
const shared = rules(path.join(tokensDir, "theme.css"))
const themeVars = shared.find((r) => r.selector === "@theme inline")?.vars ?? []
for (const r of shared) {
  if (r.selector === "@theme inline") continue
  for (const [n] of r.vars) setIn.set(n, [...(setIn.get(n) ?? []), "shared"])
}

// brand files
for (const b of loadBrands(tokensDir)) {
  if (!b.light.length) errors.push(`brands/${b.name}/brand.css: no light block (a selector with data-brand and without .dark)`)
  if (!b.dark.length) errors.push(`brands/${b.name}/brand.css: no dark block (a selector with .dark)`)
  brandInfo.push({ name: b.name, lightVars: b.lightVars, darkVars: b.darkVars })
  for (const n of b.lightVars.keys()) setIn.set(n, [...(setIn.get(n) ?? []), b.name])
  for (const n of b.darkVars.keys()) if (!b.lightVars.has(n)) errors.push(`${n}: set in the dark block of brand "${b.name}" but not in its light block`)
}

for (const [n, where] of setIn) {
  const e = data.tokens[n]
  if (!e) { errors.push(`${n}: no class. Add it to token-classification.json.`); continue }
  if (!classes.has(e.class)) { errors.push(`${n}: unknown class "${e.class}"`); continue }
  const sharedClass = e.class === "constant" || e.class === "derived"
  for (const w of where) {
    if (sharedClass && w !== "shared") errors.push(`${n}: ${e.class} token set in brand "${w}". It belongs in theme.css.`)
    if (!sharedClass && w === "shared") errors.push(`${n}: ${e.class} token set in theme.css. It belongs in a brand file.`)
  }
}
for (const n of Object.keys(data.tokens)) {
  if (!setIn.has(n)) errors.push(`${n}: in token-classification.json but set in no file. Remove the entry.`)
}
for (const b of brandInfo) {
  for (const [n] of b.lightVars) {
    if (data.tokens[n]?.class === "semantic-color" && !b.darkVars.has(n)) errors.push(`${n}: semantic-color but missing in the dark block of brand "${b.name}"`)
  }
  for (const [n] of b.darkVars) {
    if (data.tokens[n]?.class === "palette") errors.push(`${n}: a palette token must not change in the dark block of brand "${b.name}"`)
  }
}

const patterns = data.patterns.map((p) => ({ ...p, re: new RegExp(p.match) }))
for (const [n, v] of themeVars) {
  const p = patterns.find((x) => x.re.test(n))
  if (!p) { errors.push(`${n}: @theme variable matches no pattern`); continue }
  if (p.class === "alias") {
    const m = v.match(/^var\((--[\w-]+)\)$/)
    if (!m) errors.push(`${n}: expected var(--token), got "${v}"`)
    else if (!data.tokens[m[1]]) errors.push(`${n}: points to ${m[1]}, which is not classified`)
  }
}

const planned = new Map()
for (const [n, e] of Object.entries(data.tokens)) {
  if (!e.next) continue
  if (data.tokens[e.next]) errors.push(`${n}: next name ${e.next} already exists`)
  if (planned.has(e.next)) errors.push(`${n}: next name ${e.next} also used by ${planned.get(e.next)}`)
  planned.set(e.next, n)
}

if (errors.length) {
  console.error(`check-token-classification: ${errors.length} problem(s)`)
  for (const e of errors) console.error("  " + e)
  process.exit(1)
}
const count = {}
for (const e of Object.values(data.tokens)) count[e.class] = (count[e.class] || 0) + 1
const summary = Object.entries(count).map(([k, v]) => `${k} ${v}`).join(", ")
console.log(`check-token-classification: ${Object.keys(data.tokens).length} tokens classified, ${brandInfo.length} brand(s) (${summary})`)
