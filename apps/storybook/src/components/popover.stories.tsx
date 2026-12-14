import type { Meta, StoryObj } from "@storybook/react-vite"

import { PopoverSection } from "@playground/App"

const meta = {
  title: "Components/Popover",
  parameters: {
    docs: { description: { component: "A floating panel anchored to a trigger, for small forms and settings." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <PopoverSection />,
}
