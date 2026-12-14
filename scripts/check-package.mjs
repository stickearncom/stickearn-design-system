// Checks what we would publish. Run after `pnpm build`.
// Packs @stickearn/ui and @stickearn/tokens, then checks the files inside each tarball:
//   1. only expected paths (no src, stories, test brand, source maps, env files),
//   2. every file named in publishConfig.exports exists,
//   3. no workspace: ranges are left in dependencies,
//   4. no secrets, internal host names, e-mail addresses or unknown URLs in text files.
// Usage: node scripts/check-package.mjs [--extra-pattern <regex>]  (the extra pattern is for testing the check itself)
import { execFileSync } from "node:child_process"
import { mkdtempSync, readFileSync, readdirSync, statSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, relative } from "node:path"

const packages = ["packages/tokens", "packages/ui"]
const argIndex = process.argv.indexOf("--extra-pattern")
const extra = argIndex > -1 ? [new RegExp(process.argv[argIndex + 1])] : []

const allowedPaths = [
  /^package\.json$/, /^README\.md$/, /^LICENSE$/, /^CHANGELOG\.md$/,
  /^dist\//,
  /^(theme\.css|tokens\.json|token-classification\.json|brand-contract\.json)$/,
  /^brands\/playlog\//,
]
const forbiddenPaths = [
  [/(^|\/)brands\/(?!playlog\/)/, "a brand other than playlog (the test brand must not ship)"],
  [/(^|\/)src\//, "source folder"], [/\.stories\./, "story file"], [/\.map$/, "source map"],
  [/(^|\/)\.env/, "env file"], [/(^|\/)node_modules\//, "node_modules"], [/\.tsbuildinfo$/, "tsbuildinfo"],
]
const secretPatterns = [
  [/npm_[A-Za-z0-9]{30,}/, "npm token"], [/gh[pousr]_[A-Za-z0-9]{30,}/, "GitHub token"],
  [/AKIA[0-9A-Z]{16}/, "AWS key"], [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
  [/xox[abprs]-[A-Za-z0-9-]{10,}/, "Slack token"], [/(api[_-]?key|secret|password|passwd)["']?\s*[:=]\s*["'][^"']{8,}["']/i, "key or secret assignment"],
  [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, "e-mail address"],
  [/stickearn\.(net|com|io)|atlassian|bitbucket\.org|internal|\.local\b|localhost|127\.0\.0\.1|192\.168\.|10\.\d+\.\d+\.\d+/i, "internal host name or address"],
  ...extra.map((r) => [r, "extra pattern"]),
]
// URLs that may appear: XML namespaces and links in docs and library comments.
const allowedUrl = /^https?:\/\/(www\.w3\.org|github\.com|ui\.shadcn\.com|base-ui\.com|tailwindcss\.com|recharts\.org|react\.dev|reactjs\.org|developer\.mozilla\.org|registry\.npmjs\.org|npmjs\.com|www\.npmjs\.com|spdx\.org|json-schema\.org|fonts\.google\.com|openfontlicense\.org|scripts\.sil\.org)(\/|$)/
const textFile = /\.(js|mjs|cjs|css|json|md|ts|tsx|d\.ts|txt|svg|html)$/

const problems = []
const work = mkdtempSync(join(tmpdir(), "pkgcheck-"))

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
}

for (const pkg of packages) {
  const out = join(work, pkg.replace("/", "-"))
  execFileSync("mkdir", ["-p", out])
  const before = new Set(readdirSync(out))
  execFileSync("pnpm", ["pack", "--pack-destination", out], { cwd: pkg, stdio: "pipe" })
  const tgz = readdirSync(out).find((f) => f.endsWith(".tgz") && !before.has(f))
  execFileSync("tar", ["-xzf", join(out, tgz), "-C", out])
  const root = join(out, "package")
  const files = walk(root).map((f) => relative(root, f))
  const manifest = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))
  const label = manifest.name

  for (const f of files) {
    if (!allowedPaths.some((r) => r.test(f))) problems.push(`${label}: unexpected file ${f}`)
    for (const [r, why] of forbiddenPaths) if (r.test(f)) problems.push(`${label}: ${f} is not allowed (${why})`)
  }

  for (const field of ["dependencies", "peerDependencies", "optionalDependencies"]) {
    for (const [name, range] of Object.entries(manifest[field] ?? {})) {
      if (String(range).startsWith("workspace:")) problems.push(`${label}: ${field}.${name} is still ${range}`)
    }
  }

  const targets = []
  ;(function collect(v) {
    if (typeof v === "string") targets.push(v)
    else if (v && typeof v === "object") Object.values(v).forEach(collect)
  })(manifest.exports)
  for (const t of targets) {
    const rel = t.replace(/^\.\//, "")
    if (rel.includes("*")) {
      const re = new RegExp("^" + rel.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace("*", ".+") + "$")
      if (!files.some((f) => re.test(f))) problems.push(`${label}: export target ${t} matches no file`)
    } else if (!files.includes(rel)) problems.push(`${label}: export target ${t} is missing`)
  }
  // A wildcard export only proves that some file matches. Check that every source entry was built.
  if (pkg === "packages/ui") {
    for (const folder of ["components", "hooks", "lib", "icons"]) {
      for (const file of walk(join(pkg, "src", folder)).filter((x) => /\.(ts|tsx)$/.test(x) && !/\.d\.ts$/.test(x))) {
        const base = relative(join(pkg, "src"), file).replace(/\.(ts|tsx)$/, "")
        for (const ext of [".js", ".d.ts"]) {
          if (!files.includes(`dist/${base}${ext}`)) problems.push(`${label}: dist/${base}${ext} is missing`)
        }
      }
    }
    if (!files.includes("dist/styles.css")) problems.push(`${label}: dist/styles.css is missing`)
  }
  if (!manifest.exports) problems.push(`${label}: no exports field in the packed package.json`)
  if (JSON.stringify(manifest.exports).includes("/src/")) problems.push(`${label}: exports still point at src/`)

  for (const f of files.filter((f) => textFile.test(f))) {
    const text = readFileSync(join(root, f), "utf8")
    for (const [re, why] of secretPatterns) {
      const m = text.match(re)
      if (m) problems.push(`${label}: ${f} contains ${why}: ${m[0].slice(0, 60)}`)
    }
    for (const url of text.match(/https?:\/\/[^\s"'`)<>\\]+/g) ?? []) {
      if (!allowedUrl.test(url)) problems.push(`${label}: ${f} has an unlisted URL: ${url.slice(0, 80)}`)
    }
  }
  console.log(`check-package: ${label} ${manifest.version}: ${files.length} files, ${targets.length} export targets`)
}

rmSync(work, { recursive: true, force: true })
if (problems.length) {
  console.error(`\ncheck-package: ${problems.length} problem(s)`)
  for (const p of [...new Set(problems)].slice(0, 40)) console.error("  - " + p)
  process.exit(1)
}
console.log("check-package: ok")
