import type { Meta, StoryObj } from "@storybook/react-vite"

import { EmptyExample } from "@playground/display-section"

const meta = {
  title: "Components/Empty",
  parameters: {
    docs: { description: { component: "The empty state for tables, lists and search results: an icon or avatar, a title, a short explanation and the next action." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <EmptyExample />,
}
