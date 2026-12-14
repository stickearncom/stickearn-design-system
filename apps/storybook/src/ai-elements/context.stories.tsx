import type { Meta, StoryObj } from "@storybook/react-vite"

import { ContextExample } from "@playground/agent-section"

const meta = {
  title: "AI elements/Context",
  parameters: {
    docs: { description: { component: "Shows how much of the model context window is used, with level thresholds." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ContextExample />,
}
