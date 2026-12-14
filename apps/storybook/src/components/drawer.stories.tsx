import type { Meta, StoryObj } from "@storybook/react-vite"

import { DrawerExample } from "@playground/controls-section"

const meta = {
  title: "Components/Drawer",
  parameters: {
    docs: { description: { component: "A bottom panel for small screens. Swipe down, press Escape, tap the scrim or use the close button." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <DrawerExample />,
}
