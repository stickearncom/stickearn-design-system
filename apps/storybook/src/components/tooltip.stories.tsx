import type { Meta, StoryObj } from "@storybook/react-vite"

import { TooltipSection } from "@playground/App"

const meta = {
  title: "Components/Tooltip",
  parameters: {
    docs: { description: { component: "A short text label for an icon or control that opens on hover and focus. Do not put essential information in a tooltip." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <TooltipSection />,
}
