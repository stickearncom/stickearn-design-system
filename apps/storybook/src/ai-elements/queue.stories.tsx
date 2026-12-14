import type { Meta, StoryObj } from "@storybook/react-vite"

import { QueueExample } from "@playground/agent-section"

const meta = {
  title: "AI elements/Queue",
  parameters: {
    docs: { description: { component: "A list of queued to-dos with their status." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <QueueExample />,
}
