import type { Meta, StoryObj } from "@storybook/react-vite"

import { PlanTaskExample } from "@playground/agent-section"

const meta = {
  title: "AI elements/Plan and Task",
  parameters: {
    docs: { description: { component: "A plan with ordered steps and states, and tasks that group the work." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <PlanTaskExample />,
}
