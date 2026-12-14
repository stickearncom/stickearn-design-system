import type { Meta, StoryObj } from "@storybook/react-vite"

import { TraceExample } from "@playground/chat-section"

const meta = {
  title: "AI elements/Reasoning, Tool, Confirmation, Sources",
  parameters: {
    docs: { description: { component: "The parts of an assistant turn: collapsible reasoning, tool calls with their states, a confirmation step and the sources list." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <TraceExample />,
}
