import type { Meta, StoryObj } from "@storybook/react-vite"

import { ContextMenuExample } from "@playground/nav-section"

const meta = {
  title: "Components/Context Menu",
  parameters: {
    docs: { description: { component: "A menu that opens on right click or long press. Supports groups, sub menus, checkbox items, radio items and a destructive item." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ContextMenuExample />,
}
