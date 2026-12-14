import type { Meta, StoryObj } from "@storybook/react-vite"

import { ChainOfThoughtExample } from "@playground/agent-section"

const meta = {
  title: "AI elements/Chain of Thought",
  parameters: {
    docs: { description: { component: "A step by step view of how the agent reached an answer." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ChainOfThoughtExample />,
}
