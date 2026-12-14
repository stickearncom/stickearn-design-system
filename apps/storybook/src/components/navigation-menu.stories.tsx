import type { Meta, StoryObj } from "@storybook/react-vite"

import { NavigationMenuExample } from "@playground/nav-section"

const meta = {
  title: "Components/Navigation Menu",
  parameters: {
    docs: { description: { component: "Site and product navigation with trigger items that open content panels. It is hidden below the md breakpoint; small screens use the Sidebar." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <NavigationMenuExample />,
}
