import type { Meta, StoryObj } from "@storybook/react-vite"

import { Code, Lead, Note, PageHeading, SectionHeading, Table } from "./doc-kit"
import { typeFamilies, typeStyles } from "./tokens"

const meta = {
  title: "Foundations/Typography",
  parameters: { layout: "fullscreen" },
  tags: ["!autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

// Static class names, so Tailwind can see every one of them when it scans this file.
const TYPE_CLASS: Record<string, string> = {
  display: "text-display",
  headline: "text-headline",
  keyword: "text-keyword",
  h1: "text-h1",
  h2: "text-h2",
  subheadline: "text-subheadline",
  h3: "text-h3",
  "section-number": "text-section-number",
  "body-lg": "text-body-lg",
  body: "text-body",
  "body-sm": "text-body-sm",
  label: "text-label",
  "label-sm": "text-label-sm",
  caption: "text-caption",
  eyebrow: "text-eyebrow uppercase",
  kpi: "text-kpi tabular-nums",
  "kpi-sm": "text-kpi-sm tabular-nums",
  "line-category": "text-line-category font-logo",
  "line-product": "text-line-product font-logo",
}

// Heading-like styles take ink-heading; running text takes foreground.
const HEADING_STYLES = new Set(["display", "headline", "keyword", "h1", "h2", "h3", "subheadline", "section-number", "kpi", "kpi-sm"])

const SAMPLE: Record<string, string> = {
  display: "Reach, proven",
  headline: "Reach that you can prove",
  keyword: "Reach",
  h1: "Q3 roadside reach",
  h2: "Impressions by city",
  subheadline: "Findings from 25 cities",
  h3: "Card title",
  "section-number": "01",
  "body-lg": "Reach is the share of adults who passed at least one screen.",
  body: "Reach is the share of adults who passed at least one screen.",
  "body-sm": "Reach is the share of adults who passed at least one screen.",
  label: "Save changes",
  "label-sm": "Save",
  caption: "Q1–Q3 2025 · 25 cities · Playlog panel",
  eyebrow: "Roadside",
  kpi: "Rp 12,4 M",
  "kpi-sm": "48,6 M",
  "line-category": "Roadside",
  "line-product": "Playlog",
}

const GROUPS: { title: string; note: string; keys: string[] }[] = [
  {
    title: "App",
    note: "Product UI. h1 page title, h2 section, h3 card title, body-sm for tables, menus and fields, label for form labels and buttons, caption for meta.",
    keys: ["h1", "h2", "h3", "body-sm", "label", "label-sm", "caption"],
  },
  {
    title: "Numbers",
    note: "Stat values use kpi and kpi-sm with tabular numerals so columns line up.",
    keys: ["kpi", "kpi-sm"],
  },
  {
    title: "Website and editorial",
    note: "Marketing pages and reports.",
    keys: ["display", "headline", "keyword", "subheadline", "section-number", "body-lg", "body", "eyebrow"],
  },
  {
    title: "Logo lockups",
    note: "Funnel Display, only inside logos and product-line lockups. Never for UI or body text.",
    keys: ["line-category", "line-product"],
  },
]

function Specimen({ name }: { name: string }) {
  const spec = typeStyles[name]
  return (
    <tr>
      <td className="w-48 align-top">
        <div className="font-semibold text-foreground">{name}</div>
        <div className="font-mono text-caption text-muted-foreground">{TYPE_CLASS[name]?.split(" ")[0]}</div>
      </td>
      <td className="font-mono text-caption whitespace-nowrap text-muted-foreground">
        {spec.fontSize} / {spec.lineHeight}
        <br />
        {spec.fontWeight}
        {spec.letterSpacing ? ` · ${spec.letterSpacing}` : ""}
      </td>
      <td className="max-w-xl">
        <span className={`block ${HEADING_STYLES.has(name) ? "text-ink-heading" : "text-foreground"} ${TYPE_CLASS[name] ?? ""}`}>{SAMPLE[name] ?? name}</span>
      </td>
    </tr>
  )
}

export const Overview: Story = {
  name: "Overview",
  render: () => (
    <div className="mx-auto flex max-w-6xl flex-col gap-3 p-8">
      <PageHeading>Typography</PageHeading>
      <Lead>
        <strong>Reddit Sans</strong> is the only UI and editorial face. <strong>Reddit Mono</strong> is for code only.{" "}
        <strong>Funnel Display</strong> is the logotype face and appears only inside logos and product-line lockups.
      </Lead>
      <Note>
        Type tokens are Tailwind font sizes (<Code>text-body-sm</Code>, <Code>text-label</Code>): each carries size,
        line height, weight and letter spacing. <Code>pnpm lint</Code> fails if the stylesheet and{" "}
        <Code>tokens.json</Code> disagree.
      </Note>

      <SectionHeading>Families</SectionHeading>
      <Table head={["Family", "Tailwind", "Stack"]}>
        {Object.entries(typeFamilies).map(([name, stack]) => (
          <tr key={name}>
            <td className="font-semibold text-foreground">{name}</td>
            <td className="font-mono text-caption text-muted-foreground">font-{name}</td>
            <td className="font-mono text-caption text-muted-foreground">{stack}</td>
          </tr>
        ))}
      </Table>

      {GROUPS.map((g) => (
        <section key={g.title} className="flex flex-col gap-3">
          <SectionHeading>{g.title}</SectionHeading>
          <Note>{g.note}</Note>
          <Table head={["Style", "Size / line · weight", "Specimen"]}>
            {g.keys.map((key) => (
              <Specimen key={key} name={key} />
            ))}
          </Table>
        </section>
      ))}

      <SectionHeading>Casing</SectionHeading>
      <Note>
        Headlines of one to three words use Title Case. Longer headlines use Sentence case. Buttons, tabs, menu items
        and labels use Sentence case.
      </Note>
    </div>
  ),
}
