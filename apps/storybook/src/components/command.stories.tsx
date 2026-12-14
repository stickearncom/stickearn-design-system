import type { Meta, StoryObj } from "@storybook/react-vite"

import { CommandExample } from "@playground/nav-section"

const meta = {
  title: "Components/Command",
  parameters: {
    docs: { description: { component: "A command palette: a search input with grouped, filterable items, icons and shortcuts. Opens in a dialog with Cmd or Ctrl plus K." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <CommandExample />,
}
