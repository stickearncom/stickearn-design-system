import type { Meta, StoryObj } from "@storybook/react-vite"

import { DropdownMenuSection } from "@playground/App"

const meta = {
  title: "Components/Dropdown Menu",
  parameters: {
    docs: { description: { component: "A menu opened from a button: items with icons and shortcuts, groups, checkbox and radio items, sub menus and a destructive item." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <DropdownMenuSection />,
}
