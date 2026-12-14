import type { Meta, StoryObj } from "@storybook/react-vite"

import { MenubarExample } from "@playground/nav-section"

const meta = {
  title: "Components/Menubar",
  parameters: {
    docs: { description: { component: "A horizontal application menu with sub menus, checkbox items and radio items." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <MenubarExample />,
}
