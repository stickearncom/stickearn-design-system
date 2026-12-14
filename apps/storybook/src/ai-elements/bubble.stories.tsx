import type { Meta, StoryObj } from "@storybook/react-vite"

import { BubbleExample } from "@playground/chat-section"

const meta = {
  title: "AI elements/Bubble and Message",
  parameters: {
    docs: { description: { component: "Message bubbles, message groups, avatars, reactions and actions for user and assistant turns." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <BubbleExample />,
}
