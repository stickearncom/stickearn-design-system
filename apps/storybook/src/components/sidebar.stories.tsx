import type { Meta, StoryObj } from "@storybook/react-vite"

import { SidebarSection } from "@playground/App"

const meta = {
  title: "Components/Sidebar",
  parameters: {
    docs: { description: { component: "The app navigation: a 248px sidebar that can collapse to icons or slide off-canvas, with groups, badges, sub menus and a mobile sheet." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <SidebarSection />,
}
