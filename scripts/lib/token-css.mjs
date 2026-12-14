// Shared helpers for the token checks: read the token stylesheets.
import fs from "node:fs"
import path from "node:path"

/** Top-level rules of a stylesheet as { selector, vars: [[name, value]] }. Comments and @layer blocks are removed. */
export function rules(file) {
  let css = fs.readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "")
  css = css.replace(/@layer\s+\w+\s*\{[\s\S]*\n\}\s*$/m, "")
  const out = []
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = m[1].trim().replace(/\s+/g, " ")
    if (selector.startsWith("@font-face")) continue
    const vars = [...m[2].matchAll(/^\s*(--[\w-]+)\s*:\s*([^;]+);/gm)].map((x) => [x[1], x[2].trim()])
    out.push({ selector, vars })
  }
  return out
}

/** Every packages/tokens/brands/<name>/brand.css, split into its light and dark blocks. */
export function loadBrands(tokensDir) {
  const dir = path.join(tokensDir, "brands")
  const brands = []
  for (const name of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const file = path.join(dir, name, "brand.css")
    if (!fs.existsSync(file)) continue
    const rs = rules(file)
    const light = rs.filter((r) => r.selector.includes("data-brand") && !r.selector.includes(".dark"))
    const dark = rs.filter((r) => r.selector.includes(".dark"))
    brands.push({
      name,
      light,
      dark,
      lightVars: new Map(light.flatMap((r) => r.vars)),
      darkVars: new Map(dark.flatMap((r) => r.vars)),
    })
  }
  return brands
}
