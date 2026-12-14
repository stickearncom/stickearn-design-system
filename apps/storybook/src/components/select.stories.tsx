import type { Meta, StoryObj } from "@storybook/react-vite"

import { SelectSection } from "@playground/App"

const meta = {
  title: "Components/Select",
  parameters: {
    docs: { description: { component: "A custom select with a popup list. Use Native Select when the list is long or the platform picker is better." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <SelectSection />,
}
