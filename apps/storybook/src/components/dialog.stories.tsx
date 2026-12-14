import type { Meta, StoryObj } from "@storybook/react-vite"

import { DialogSection } from "@playground/App"

const meta = {
  title: "Components/Dialog",
  parameters: {
    docs: { description: { component: "A modal window for focused tasks such as forms. The page is dimmed with the scrim token, focus stays inside and Escape closes it." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <DialogSection />,
}
