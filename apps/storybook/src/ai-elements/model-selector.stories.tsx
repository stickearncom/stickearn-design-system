import type { Meta, StoryObj } from "@storybook/react-vite"

import { ModelSelectorExample } from "@playground/agent-section"

const meta = {
  title: "AI elements/Model Selector",
  parameters: {
    docs: { description: { component: "Pick a model and a reasoning effort." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ModelSelectorExample />,
}
