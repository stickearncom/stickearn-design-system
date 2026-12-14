import type { Meta, StoryObj } from "@storybook/react-vite"

import { ToastSection } from "@playground/App"

const meta = {
  title: "Components/Sonner (Toast)",
  parameters: {
    docs: { description: { component: "Short messages that confirm an action. The Toaster is mounted once by the Storybook preview; call toast() from anywhere." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ToastSection />,
}
