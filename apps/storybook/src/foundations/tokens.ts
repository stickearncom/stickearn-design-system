import tokens from "@stickearn/tokens/tokens.json"
import themeCss from "@stickearn/tokens/theme.css?raw"
import classification from "@stickearn/tokens/token-classification.json"

/**
 * Read-only views of the design tokens for the Foundations pages.
 * The values come from packages/tokens: tokens.json (data) and theme.css (CSS variable and Tailwind names).
 * Nothing here is copied by hand, so these pages cannot drift from the code.
 */

export type ModeColors = Record<string, string>

export const palette = tokens.palette as Record<string, string>
export const light = tokens.color.light as ModeColors
export const dark = tokens.color.dark as ModeColors
export const shadcnMapping = tokens.shadcnMapping as Record<string, string>
export const typeStyles = tokens.type.styles as Record<
  string,
  { fontSize: string; lineHeight: string; fontWeight: number; letterSpacing?: string; family: string }
>
export const typeFamilies = tokens.type.families as Record<string, string>
export const spacing = tokens.spacing as Record<string, string>
export const radius = tokens.radius as Record<string, string>
export const size = tokens.size as Record<string, string>
export const stroke = tokens.stroke as Record<string, string>
export const motion = tokens.motion as Record<string, string>
export const shadow = tokens.shadow as Record<string, { light: string; dark: string }>
export const opacity = tokens.opacity as Record<string, number>
export const productLines = tokens.productLines as Record<string, string>

/** CSS variable -> Tailwind colour name, read from the `@theme inline` block in theme.css. */
const colorUtilities = new Map<string, string[]>()
for (const m of themeCss.matchAll(/--color-([a-z0-9-]+):\s*var\((--[a-z0-9-]+)\)/g)) {
  const [, name, variable] = m
  colorUtilities.set(variable, [...(colorUtilities.get(variable) ?? []), name])
}

/**
 * The CSS variable for a token key such as "space-4" or "surface-brand": `--ds-` when the shared
 * token exists in token-classification.json, otherwise `--pl-` (palette and Playlog-only tokens).
 */
export function tokenVar(key: string): string {
  const shared = `--ds-${key}`
  return shared in classification.tokens ? shared : `--pl-${key}`
}

/** The CSS variable that carries a Playlog colour token (see docs/02-design/brand/BRAND.md, "shadcn token mapping"). */
export function cssVariableFor(key: string): string {
  if (key === "accent") return "--ds-brand-accent"
  const mapped = shadcnMapping[key]
  return mapped ? `--${mapped}` : tokenVar(key)
}

/** Tailwind colour names (use as bg-*, text-*, border-*) that resolve to this token. */
export function utilitiesFor(key: string): string[] {
  const own = colorUtilities.get(cssVariableFor(key)) ?? []
  return [...new Set(own)]
}

export function hexToRgb(hex: string): [number, number, number] | null {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim())
  if (!m) return null
  const n = parseInt(m[1], 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function channel(v: number) {
  const s = v / 255
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

/** WCAG 2.x contrast ratio between two #rrggbb colours, or null when either is not a plain hex colour. */
export function contrast(foreground: string, background: string): number | null {
  const a = hexToRgb(foreground)
  const b = hexToRgb(background)
  if (!a || !b) return null
  const l = (c: [number, number, number]) => 0.2126 * channel(c[0]) + 0.7152 * channel(c[1]) + 0.0722 * channel(c[2])
  const [hi, lo] = [l(a), l(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
