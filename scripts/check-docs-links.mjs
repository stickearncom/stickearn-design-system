// Checks the Markdown docs: every relative link points at a file that exists,
// every #anchor points at a heading that exists, and every `docs/...` path
// written in code spans exists. Run with `pnpm check:docs`.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { dirname, join, relative, resolve, sep } from "node:path"

const root = resolve(import.meta.dirname, "..")
const SKIP_DIRS = new Set(["node_modules", ".git", "storybook-static", "dist", ".turbo"])
const SKIP_FILES = new Set([".github/CODEOWNERS"])

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path, out)
    else if (name.endsWith(".md")) out.push(path)
  }
  return out
}

// Remove fenced code blocks so their contents are not read as links or headings.
const stripFences = (text) => text.replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, "")

// GitHub's heading anchor: lowercase, drop punctuation, spaces to hyphens.
function slug(heading) {
  return heading
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_\- ]/gu, "")
    .replace(/ /g, "-")
}

const anchorCache = new Map()
function anchorsOf(file) {
  if (anchorCache.has(file)) return anchorCache.get(file)
  const seen = new Map()
  const set = new Set()
  for (const m of stripFences(readFileSync(file, "utf8")).matchAll(/^#{1,6}\s+(.+?)\s*#*$/gm)) {
    const base = slug(m[1])
    const n = seen.get(base) ?? 0
    seen.set(base, n + 1)
    set.add(n === 0 ? base : `${base}-${n}`)
  }
  anchorCache.set(file, set)
  return set
}

const problems = []
const files = walk(root).filter((f) => !SKIP_FILES.has(relative(root, f).split(sep).join("/")))

for (const file of files) {
  const rel = relative(root, file).split(sep).join("/")
  const text = stripFences(readFileSync(file, "utf8"))

  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const [target, hash] = m[1].split("#")
    if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue // https:, mailto:
    const path = target === "" ? file : resolve(dirname(file), target)
    if (!existsSync(path)) {
      problems.push(`${rel}: broken link "${m[1]}"`)
      continue
    }
    if (hash && statSync(path).isFile() && path.endsWith(".md") && !anchorsOf(path).has(hash)) {
      problems.push(`${rel}: no heading for anchor "#${hash}" in ${relative(root, path).split(sep).join("/")}`)
    }
  }

  for (const m of text.matchAll(/`(docs\/[\w./*-]+)`/g)) {
    const spec = m[1].replace(/\/\*$/, "/").replace(/\.$/, "")
    if (spec.includes("*")) continue
    if (!existsSync(join(root, spec))) problems.push(`${rel}: code span points at missing path "${m[1]}"`)
  }
}

if (problems.length > 0) {
  console.error(`check-docs-links: ${problems.length} problem(s)\n`)
  for (const p of problems) console.error(`  ${p}`)
  process.exit(1)
}
console.log(`check-docs-links: ${files.length} Markdown files, all links and anchors resolve.`)
