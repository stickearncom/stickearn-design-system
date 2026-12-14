import type { Meta, StoryObj } from "@storybook/react-vite"

import { ScrollAreaExample } from "@playground/display-section"

const meta = {
  title: "Components/Scroll Area",
  parameters: {
    docs: { description: { component: "A scroll container with a styled scrollbar, vertical or horizontal." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ScrollAreaExample />,
}
