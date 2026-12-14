import type { Meta, StoryObj } from "@storybook/react-vite"

import { Code, Lead, Note, PageHeading, SectionHeading, Table } from "./doc-kit"
import { motion } from "./tokens"

const meta = {
  title: "Foundations/Motion",
  parameters: { layout: "fullscreen" },
  tags: ["!autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Overview: Story = {
  name: "Overview",
  render: () => (
    <div className="mx-auto flex max-w-4xl flex-col gap-3 p-8">
      <PageHeading>Motion</PageHeading>
      <Lead>
        Motion is functional only: 120 to 200 ms ease-out for hover, focus and menus. No bouncing and no parallax.
        Use it when it explains a change, never as decoration.
      </Lead>

      <SectionHeading>Durations</SectionHeading>
      <Table head={["Token", "Value", "Use"]}>
        <tr>
          <td className="font-mono text-caption text-foreground">--ds-duration-fast</td>
          <td className="font-mono text-caption text-muted-foreground">{motion["duration-fast"]}</td>
          <td>Hover, focus and colour changes</td>
        </tr>
        <tr>
          <td className="font-mono text-caption text-foreground">--ds-duration-slow</td>
          <td className="font-mono text-caption text-muted-foreground">{motion["duration-slow"]}</td>
          <td>Panels: Sheet, Sidebar collapse</td>
        </tr>
      </Table>

      <SectionHeading>Try it</SectionHeading>
      <Note>
        Hover the boxes. Both use <Code>ease-out</Code> and the token as the duration.
      </Note>
      <div className="flex flex-wrap gap-6">
        <div className="flex h-24 w-48 items-center justify-center rounded-md border-(length:--ds-border-width) border-input bg-card text-label font-semibold text-ink-heading transition-colors duration-(--ds-duration-fast) ease-out hover:bg-accent">
          Fast
        </div>
        <div className="flex h-24 w-48 items-center justify-center rounded-md border-(length:--ds-border-width) border-input bg-card text-label font-semibold text-ink-heading transition-colors duration-(--ds-duration-slow) ease-out hover:bg-accent">
          Slow
        </div>
      </div>

      <SectionHeading>Focus and disabled</SectionHeading>
      <Note>
        Focus is a 2px solid <Code>--ring</Code> outline with a 2px offset on every interactive element. Disabled is
        40% opacity with no pointer events. Both are built into each component; never remove the focus ring.
      </Note>
    </div>
  ),
}
