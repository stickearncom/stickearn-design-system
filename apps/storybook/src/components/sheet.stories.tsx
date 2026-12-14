import type { Meta, StoryObj } from "@storybook/react-vite"

import { SheetSection } from "@playground/App"

const meta = {
  title: "Components/Sheet",
  parameters: {
    docs: { description: { component: "A panel that slides in from an edge of the screen for secondary tasks." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <SheetSection />,
}
