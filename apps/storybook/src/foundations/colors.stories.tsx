import type { Meta, StoryObj } from "@storybook/react-vite"

import { Badge } from "@stickearn/ui/components/badge"
import { Code, Lead, Note, PageHeading, SectionHeading, Table } from "./doc-kit"
import {
  contrast,
  cssVariableFor,
  dark,
  light,
  palette,
  productLines,
  utilitiesFor,
} from "./tokens"

const meta = {
  title: "Foundations/Colors",
  parameters: { layout: "fullscreen" },
  tags: ["!autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const GROUPS: { title: string; note: string; keys: string[] }[] = [
  {
    title: "Surfaces",
    note: "Grounds for pages, cards, menus and brand bands.",
    keys: ["bg", "surface", "surface-sunken", "surface-raised", "surface-brand", "surface-accent", "surface-hover", "surface-selected"],
  },
  {
    title: "Ink",
    note: "Text and link colours. Playlog Green and Blue never carry text on white or light grey.",
    keys: ["ink", "ink-heading", "ink-muted", "ink-on-brand", "ink-on-brand-accent", "ink-on-accent", "link"],
  },
  {
    title: "Lines and focus",
    note: "Hairlines, control borders and the 2px focus ring.",
    keys: ["border", "border-strong", "focus-ring"],
  },
  {
    title: "Actions",
    note: "Primary and destructive fills with their hover and text colours. In dark mode primary flips to Green with Dark Blue text.",
    keys: ["primary", "primary-hover", "on-primary", "danger-strong", "destructive-hover", "on-danger", "accent"],
  },
  {
    title: "Status",
    note: "Use *-text for words and *-surface for alert and badge grounds. Status is always a word or an icon plus colour.",
    keys: ["success", "success-text", "success-surface", "warning", "warning-text", "warning-surface", "danger", "danger-text", "danger-surface", "info", "info-text", "info-surface"],
  },
  {
    title: "Charts",
    note: "chart-1 to chart-8 in order. Most charts need two or three series.",
    keys: ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "chart-6", "chart-7", "chart-8", "chart-grid"],
  },
  {
    title: "Code syntax",
    note: "For code only, never for status or text elsewhere.",
    keys: ["syntax-keyword", "syntax-string", "syntax-number", "syntax-comment"],
  },
  {
    title: "Product lines and overlay",
    note: "Line colours keep a channel in one colour everywhere.",
    keys: ["line-label", "line-divider", "scrim"],
  },
]

const listed = new Set(GROUPS.flatMap((g) => g.keys))
const OTHER = Object.keys(light).filter((k) => !listed.has(k))
if (OTHER.length) GROUPS.push({ title: "Other", note: "Tokens not in a group above.", keys: OTHER })

function Chip({ color, label }: { color: string; label: string }) {
  return (
    <span
      aria-hidden="true"
      title={`${label}: ${color}`}
      className="inline-block size-8 shrink-0 rounded-md border-(length:--ds-border-width) border-border"
      style={{ background: color }}
    />
  )
}

function PaletteSwatches() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {Object.entries(palette).map(([name, hex]) => (
        <li key={name} className="flex flex-col overflow-hidden rounded-lg border-(length:--ds-border-width) border-border bg-card">
          <span className="h-16" style={{ background: hex }} />
          <span className="flex flex-col gap-0.5 p-3">
            <span className="text-label font-semibold text-foreground">{name}</span>
            <span className="font-mono text-caption text-muted-foreground">{hex}</span>
            <span className="font-mono text-caption text-muted-foreground">--pl-{name}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

function SemanticTable({ keys }: { keys: string[] }) {
  return (
    <Table head={["Token", "Light", "Dark", "CSS variable", "Tailwind"]}>
      {keys.map((key) => (
        <tr key={key}>
          <td className="font-semibold text-foreground">{key}</td>
          <td>
            <span className="flex items-center gap-2">
              <Chip color={light[key]} label={`${key} light`} />
              <span className="font-mono text-caption text-muted-foreground">{light[key]}</span>
            </span>
          </td>
          <td>
            <span className="flex items-center gap-2">
              <Chip color={dark[key]} label={`${key} dark`} />
              <span className="font-mono text-caption text-muted-foreground">{dark[key]}</span>
            </span>
          </td>
          <td className="font-mono text-caption text-muted-foreground">{cssVariableFor(key)}</td>
          <td className="font-mono text-caption text-muted-foreground">
            {utilitiesFor(key).join(", ") || "none"}
          </td>
        </tr>
      ))}
    </Table>
  )
}

const PAIRS: { fg: string; bg: string; use: string; min: number }[] = [
  { fg: "ink", bg: "bg", use: "Body text on the page", min: 4.5 },
  { fg: "ink", bg: "surface", use: "Body text on a card", min: 4.5 },
  { fg: "ink-muted", bg: "bg", use: "Secondary text on the page", min: 4.5 },
  { fg: "ink-muted", bg: "surface", use: "Secondary text on a card", min: 4.5 },
  { fg: "ink-heading", bg: "surface", use: "Headings and KPI values", min: 4.5 },
  { fg: "link", bg: "surface", use: "Links", min: 4.5 },
  { fg: "on-primary", bg: "primary", use: "Primary button label", min: 4.5 },
  { fg: "ink-on-brand", bg: "surface-brand", use: "Text on a brand band", min: 4.5 },
  { fg: "ink-on-brand-accent", bg: "surface-brand", use: "Emphasised word on a brand band", min: 4.5 },
  { fg: "ink-on-accent", bg: "surface-accent", use: "Statement block", min: 4.5 },
  { fg: "ink-heading", bg: "surface-hover", use: "Quiet button hover", min: 4.5 },
  { fg: "ink-heading", bg: "surface-selected", use: "Selected item", min: 4.5 },
  { fg: "on-danger", bg: "danger-strong", use: "Destructive button label", min: 4.5 },
  { fg: "success-text", bg: "success-surface", use: "Success alert and badge", min: 4.5 },
  { fg: "warning-text", bg: "warning-surface", use: "Warning alert and badge", min: 4.5 },
  { fg: "danger-text", bg: "danger-surface", use: "Error alert and badge", min: 4.5 },
  { fg: "info-text", bg: "info-surface", use: "Info alert and badge", min: 4.5 },
  { fg: "border-strong", bg: "surface", use: "Control borders (non-text, 3:1)", min: 3 },
]

function ContrastTable() {
  const cell = (mode: Record<string, string>, p: (typeof PAIRS)[number]) => {
    const ratio = contrast(mode[p.fg], mode[p.bg])
    if (ratio === null) return <span className="text-muted-foreground">n/a</span>
    return (
      <span className="flex items-center gap-2">
        <span className="font-mono text-caption tabular-nums">{ratio.toFixed(2)}:1</span>
        <Badge variant={ratio >= p.min ? "success" : "destructive"}>{ratio >= p.min ? "Pass" : "Fail"}</Badge>
      </span>
    )
  }
  return (
    <Table head={["Foreground on background", "Used for", "Needs", "Light", "Dark"]}>
      {PAIRS.map((p) => (
        <tr key={`${p.fg}-${p.bg}`}>
          <td className="font-mono text-caption text-foreground">
            {p.fg} on {p.bg}
          </td>
          <td>{p.use}</td>
          <td className="tabular-nums">{p.min}:1</td>
          <td>{cell(light, p)}</td>
          <td>{cell(dark, p)}</td>
        </tr>
      ))}
    </Table>
  )
}

export const Overview: Story = {
  name: "Overview",
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="mx-auto flex max-w-6xl flex-col gap-3 p-8">
      <PageHeading>Colors</PageHeading>
      <Lead>
        Brand colours live as CSS variables in <Code>packages/tokens</Code>. Components use semantic tokens only
        (<Code>bg-primary</Code>, <Code>text-muted-foreground</Code>, <Code>bg-success-surface</Code>), never the raw palette.
        Use the Theme toolbar to preview light and dark; both modes are listed side by side below.
      </Lead>
      <Note>
        The shadcn variable names are unchanged. shadcn&apos;s <Code>--accent</Code> is the hover fill (Playlog
        surface-hover), not Playlog Green. Playlog Green is <Code>--ds-brand-accent</Code>.
      </Note>

      <SectionHeading>Brand palette</SectionHeading>
      <Note>Theme-invariant. Reference only: do not use these directly in components.</Note>
      <PaletteSwatches />

      {GROUPS.map((g) => (
        <section key={g.title} className="flex flex-col gap-3">
          <SectionHeading>{g.title}</SectionHeading>
          <Note>{g.note}</Note>
          <SemanticTable keys={g.keys} />
        </section>
      ))}

      <SectionHeading>Product lines</SectionHeading>
      <Note>Each product line has one colour, used for tags, legends and chart series of that channel.</Note>
      <ul className="flex flex-wrap gap-3">
        {Object.entries(productLines).map(([name, ref]) => {
          const hex = palette[ref.replace(/[{}]/g, "")]
          return (
            <li key={name} className="flex items-center gap-2 rounded-md border-(length:--ds-border-width) border-border bg-card px-3 py-2">
              <Chip color={hex} label={name} />
              <span className="flex flex-col">
                <span className="text-label font-semibold text-foreground">{name}</span>
                <span className="font-mono text-caption text-muted-foreground">{hex}</span>
              </span>
            </li>
          )
        })}
      </ul>

      <SectionHeading>Contrast check</SectionHeading>
      <Note>
        Computed from the token values with the WCAG 2 formula. Text needs 4.5:1; control borders need 3:1 against
        the surface they sit on.
      </Note>
      <ContrastTable />
    </div>
  ),
}
