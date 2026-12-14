import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Input } from "@stickearn/ui/components/input"
import { toast } from "@stickearn/ui/components/sonner"
import { extraStrokeIconPaths } from "@stickearn/ui/icons/extra-icons"
import { iconPaths, strokeIconPaths } from "@stickearn/ui/icons/icon-data"
import { Icon, type IconName } from "@stickearn/ui/icons/icon"
import { Code, Lead, Note, PageHeading, SectionHeading } from "./doc-kit"

const meta = {
  title: "Foundations/Icons",
  component: Icon,
  parameters: { layout: "fullscreen" },
  tags: ["!autodocs"],
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

const FILLED = Object.keys(iconPaths) as IconName[]
const STROKE = Object.keys(strokeIconPaths) as IconName[]
const EXTRA = Object.keys(extraStrokeIconPaths) as IconName[]

function copy(name: string) {
  const snippet = `<Icon name="${name}" />`
  navigator.clipboard?.writeText(snippet).then(
    () => toast.success("Copied", { description: snippet }),
    () => toast(snippet)
  )
}

function Gallery({ title, note, names, filter }: { title: string; note: string; names: IconName[]; filter: string }) {
  const shown = names.filter((n) => n.includes(filter.trim().toLowerCase()))
  return (
    <section className="flex flex-col gap-3">
      <SectionHeading>
        {title} <span className="text-label font-medium text-muted-foreground">({shown.length})</span>
      </SectionHeading>
      <Note>{note}</Note>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
        {shown.map((name) => (
          <li key={name}>
            <button
              type="button"
              onClick={() => copy(name)}
              className="flex w-full flex-col items-center gap-2 rounded-md border-(length:--ds-border-width) border-border bg-card px-2 py-4 text-ink-heading transition-colors duration-(--ds-duration-fast) ease-out outline-none hover:bg-accent focus-visible:outline-(length:--ds-focus-ring-width) focus-visible:outline-offset-(--ds-focus-ring-offset) focus-visible:outline-solid focus-visible:outline-ring"
            >
              <Icon name={name} size={24} />
              <span className="font-mono text-caption text-muted-foreground">{name}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function IconGallery() {
  const [filter, setFilter] = React.useState("")
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-3 p-8">
      <PageHeading>Icons</PageHeading>
      <Lead>
        Icons come from the <Code>Icon</Code> component only. No other icon library. Click an icon to copy its
        snippet.
      </Lead>
      <Note>
        Default size is 20px in UI and 24px in navigation and empty states. Colour follows the text. Pair icons with
        a text label, except for universally known actions such as close and search, which need an{" "}
        <Code>aria-label</Code>. Pass <Code>title</Code> to give an icon an accessible name.
      </Note>
      <div className="max-w-sm">
        <Input
          type="search"
          aria-label="Filter icons"
          placeholder="Filter icons"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <Gallery
        title="Playlog set"
        note="48 filled outline glyphs on a 24px grid. Generated from the design system, never edited by hand."
        names={FILLED}
        filter={filter}
      />
      <Gallery
        title="Core strokes"
        note="Five 2px round-stroke glyphs that fill gaps in the set."
        names={STROKE}
        filter={filter}
      />
      <Gallery
        title="Approved extras"
        note="Extra stroke glyphs in the same style, kept in packages/tokens/icons/extra-icons.ts. To add one, ask first, then draw it on the same 24px grid."
        names={EXTRA}
        filter={filter}
      />
    </div>
  )
}

export const Overview: Story = {
  name: "Gallery",
  args: { name: "plus" },
  render: () => <IconGallery />,
}
