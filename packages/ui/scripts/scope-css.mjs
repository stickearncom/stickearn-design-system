// Scope the compiled stylesheet so it cannot change legacy pages.
// Everything applies only inside an element with class "ds-root", or inside a portal that
// our components create (data-slot ends with "-portal"). The global reset is scoped the same way.
import { readFileSync, writeFileSync, rmSync, existsSync } from "node:fs"
import postcss from "postcss"

// :is() keeps the scope at one class of specificity, so these rules beat plain legacy selectors
// such as `button`, `h2` or `.flex`. Cascade layers are removed below for the same reason:
// unlayered legacy CSS always beats layered CSS, whatever the specificity.
const SCOPE = ':is(.ds-root, [data-slot$="-portal"])'
const DARK_SCOPE = `:is(.dark ${SCOPE}, ${SCOPE}.dark)`

function splitTop(selector) {
  const parts = []
  let depth = 0
  let current = ""
  for (const ch of selector) {
    if (ch === "(" || ch === "[") depth++
    if (ch === ")" || ch === "]") depth--
    if (ch === "," && depth === 0) {
      parts.push(current)
      current = ""
    } else current += ch
  }
  parts.push(current)
  return parts.map((s) => s.trim()).filter(Boolean)
}

function scopeOne(sel) {
  // The page roots become the scope itself.
  if (/^:where\(:root\.dark\)$/.test(sel) || /^:root\.dark$/.test(sel)) return DARK_SCOPE
  if (/^(:where\(:root\)|:root|:host|html|body)$/.test(sel)) return SCOPE
  if (/^(:root|:host|html)\b/.test(sel)) return sel.replace(/^(:root|:host|html)/, SCOPE)
  // Brand selectors already carry their own attribute. Keep them, they only match when set.
  if (/^\.dark \[data-brand/.test(sel) || /^\[data-brand[^\]]*\](\.dark)?$/.test(sel)) return sel
  if (sel.startsWith(SCOPE)) return sel
  return `${SCOPE} ${sel}`
}

const css = readFileSync("dist/styles.raw.css", "utf8")
const root = postcss.parse(css)

// Remove cascade layers. Source order already is theme, base, components, utilities.
for (let more = true; more; ) {
  more = false
  root.walkAtRules("layer", (at) => {
    more = true
    if (at.nodes) at.replaceWith(at.nodes)
    else at.remove()
  })
}

root.walkRules((rule) => {
  let parent = rule.parent
  while (parent && parent.type !== "root") {
    if (parent.type === "atrule" && /keyframes|font-face|property/.test(parent.name)) return
    parent = parent.parent
  }
  rule.selectors = splitTop(rule.selector).map(scopeOne)
})

// Keyframe names are global too. Prefix them so they cannot clash with legacy animations.
const names = new Set()
root.walkAtRules(/keyframes$/, (at) => {
  names.add(at.params)
  at.params = `ds-${at.params}`
})
root.walkDecls((decl) => {
  if (!/^(animation|animation-name|--animate-.*|--tw-animation-name)$/.test(decl.prop)) return
  for (const name of names) {
    decl.value = decl.value.replace(new RegExp(`(^|[\\s,(])${name}(?=[\\s,);]|$)`, "g"), `$1ds-${name}`)
  }
})

// Isolate inherited text styles, so a legacy <body> (font size, tabular numbers, colour) does not flow into our roots.
const isolation = `/* Inherited text styles are reset at the root, so legacy body styles do not flow in. */
${SCOPE} {
  font-size: 1rem;
  font-weight: 400;
  font-style: normal;
  font-variant: normal;
  letter-spacing: normal;
  word-spacing: normal;
  text-transform: none;
  text-align: start;
  text-indent: 0;
}

`
writeFileSync("dist/styles.css", isolation + root.toString())
rmSync("dist/styles.raw.css")
if (existsSync("dist/assets/css-entry.js")) rmSync("dist/assets/css-entry.js")
console.log("scope-css: wrote dist/styles.css")
