import type { Meta, StoryObj } from "@storybook/react-vite"

import { HoverCardExample } from "@playground/display-section"

const meta = {
  title: "Components/Hover Card",
  parameters: {
    docs: { description: { component: "A preview card that opens when a link is hovered or focused. Use it for extra context, never for essential information." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <HoverCardExample />,
}
