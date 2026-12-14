// Every Portal in packages/ui/src must set data-slot="<name>-portal".
// The precompiled stylesheet is scoped to `.ds-root` and to elements whose data-slot ends in "-portal".
// A Portal without it renders outside every scope, so its content loses all styles in the published package.
import { readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"

const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n)
  return statSync(p).isDirectory() ? walk(p) : [p]
})

const problems = []
let count = 0
for (const file of walk("packages/ui/src").filter((f) => f.endsWith(".tsx"))) {
  const text = readFileSync(file, "utf8")
  for (const m of text.matchAll(/<\w+\.Portal\b([^>]*)>/g)) {
    count++
    if (!/data-slot="[a-z-]+-portal"/.test(m[1])) problems.push(`${file}: ${m[0].slice(0, 80)} has no data-slot="...-portal"`)
  }
}
if (problems.length) {
  console.error("check-portals: " + problems.length + " problem(s)\n  - " + problems.join("\n  - "))
  process.exit(1)
}
console.log(`check-portals: ${count} Portal elements, all scoped`)
