import type { Meta, StoryObj } from "@storybook/react-vite"

import { CheckpointExample } from "@playground/agent-section"

const meta = {
  title: "AI elements/Checkpoint",
  parameters: {
    docs: { description: { component: "A marker in the thread that the user can restore to." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <CheckpointExample />,
}
