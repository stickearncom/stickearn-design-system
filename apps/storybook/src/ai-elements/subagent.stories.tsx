import type { Meta, StoryObj } from "@storybook/react-vite"

import { SubagentExample } from "@playground/agent-section"

const meta = {
  title: "AI elements/Subagent",
  parameters: {
    docs: { description: { component: "Shows work delegated to a subagent and its state." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <SubagentExample />,
}
