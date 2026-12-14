import type { Meta, StoryObj } from "@storybook/react-vite"

import { ToggleSection } from "@playground/forms-section"

const meta = {
  title: "Components/Toggle and Toggle Group",
  parameters: {
    docs: { description: { component: "A two-state button, and a group of toggles for single or multiple selection." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ToggleSection />,
}
