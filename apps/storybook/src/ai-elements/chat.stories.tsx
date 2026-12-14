import type { Meta, StoryObj } from "@storybook/react-vite"

import { ThreadExample } from "@playground/chat-section"

const meta = {
  title: "AI elements/Chat",
  parameters: {
    docs: { description: { component: "The chat shell: header, thread, turns, empty state and footer with the prompt input." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ThreadExample />,
}
