import type { Meta, StoryObj } from "@storybook/react-vite"

import { SeparatorSection } from "@playground/App"

const meta = {
  title: "Components/Separator",
  parameters: {
    docs: { description: { component: "A thin line between groups of content, horizontal or vertical." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <SeparatorSection />,
}
