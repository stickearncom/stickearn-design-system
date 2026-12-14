import type { Meta, StoryObj } from "@storybook/react-vite"

import { Code, Lead, Note, PageHeading, SectionHeading, Table } from "./doc-kit"
import { opacity, radius, shadow, size, spacing, stroke, tokenVar } from "./tokens"

const meta = {
  title: "Foundations/Spacing, radius and elevation",
  parameters: { layout: "fullscreen" },
  tags: ["!autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const RADIUS_USE: Record<string, string> = {
  "radius-0": "Brand blocks, hero bands, report covers",
  "radius-sm": "Badges, checkboxes, tab triggers",
  "radius-md": "Buttons, inputs, selects, menus",
  "radius-lg": "App cards, dialogs",
  "radius-full": "Toggle tracks, avatars, radio buttons",
}

export const Overview: Story = {
  name: "Overview",
  render: () => (
    <div className="mx-auto flex max-w-6xl flex-col gap-3 p-8">
      <PageHeading>Spacing, radius and elevation</PageHeading>
      <Lead>
        Playlog is square-cut: radius caps at 8px. Spacing is a 4px base. Cards are flat (surface plus a 1px border);
        only floating layers take the overlay shadow.
      </Lead>

      <SectionHeading>Spacing</SectionHeading>
      <Note>
        Tokens <Code>--ds-space-1</Code> to <Code>--ds-space-9</Code>. Tailwind steps work too (12px is{" "}
        <Code>px-3</Code>).
      </Note>
      <Table head={["Token", "Value", "Preview"]}>
        {Object.entries(spacing).map(([name, value]) => (
          <tr key={name}>
            <td className="font-mono text-caption text-foreground">{tokenVar(name)}</td>
            <td className="font-mono text-caption text-muted-foreground">{value}</td>
            <td>
              <span className="block h-3 rounded-sm bg-primary" style={{ width: `var(${tokenVar(name)})` }} />
            </td>
          </tr>
        ))}
      </Table>

      <SectionHeading>Radius</SectionHeading>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
        {Object.entries(radius).map(([name, value]) => (
          <div key={name} className="flex flex-col gap-2">
            <div
              className="h-20 border-(length:--ds-border-width) border-input bg-surface-selected"
              style={{ borderRadius: `var(${tokenVar(name)})` }}
            />
            <div>
              <div className="font-mono text-caption text-foreground">
                {tokenVar(name)} · {value}
              </div>
              <div className="text-caption text-muted-foreground">{RADIUS_USE[name]}</div>
            </div>
          </div>
        ))}
      </div>

      <SectionHeading>Sizes and strokes</SectionHeading>
      <div className="grid gap-4 md:grid-cols-2">
        <Table head={["Size token", "Value"]}>
          {Object.entries(size).map(([name, value]) => (
            <tr key={name}>
              <td className="font-mono text-caption text-foreground">{tokenVar(name)}</td>
              <td className="font-mono text-caption text-muted-foreground">{value}</td>
            </tr>
          ))}
        </Table>
        <Table head={["Stroke and state token", "Value"]}>
          {Object.entries(stroke).map(([name, value]) => (
            <tr key={name}>
              <td className="font-mono text-caption text-foreground">{tokenVar(name)}</td>
              <td className="font-mono text-caption text-muted-foreground">{value}</td>
            </tr>
          ))}
          {Object.entries(opacity).map(([name, value]) => (
            <tr key={name}>
              <td className="font-mono text-caption text-foreground">{tokenVar(name)}</td>
              <td className="font-mono text-caption text-muted-foreground">{value}</td>
            </tr>
          ))}
        </Table>
      </div>

      <SectionHeading>Elevation</SectionHeading>
      <Note>
        The overlay shadow is for menus, popovers and dialogs. The hard Green offset shadow is for marketing feature
        cards only. Switch the Theme toolbar to see the overlay colour change.
      </Note>
      <div className="grid gap-8 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <div className="h-24 rounded-lg border-(length:--ds-border-width) border-border bg-card" />
          <span className="text-caption text-muted-foreground">Flat: card plus 1px border (no shadow)</span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="h-24 rounded-md bg-popover" style={{ boxShadow: "var(--ds-shadow-overlay)" }} />
          <span className="text-caption text-muted-foreground">
            <Code>--ds-shadow-overlay</Code> · {shadow.overlay.light}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="h-24 rounded-none bg-card" style={{ boxShadow: "var(--pl-shadow-offset)" }} />
          <span className="text-caption text-muted-foreground">
            <Code>--pl-shadow-offset</Code> · {shadow.offset.light}
          </span>
        </div>
      </div>
    </div>
  ),
}
