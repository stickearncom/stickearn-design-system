import type { Meta, StoryObj } from "@storybook/react-vite"

import { ItemExample } from "@playground/display-section"

const meta = {
  title: "Components/Item",
  parameters: {
    docs: { description: { component: "A flexible row for lists: media, title, description and actions, in default, outline and muted variants. It can render as a link." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ItemExample />,
}
