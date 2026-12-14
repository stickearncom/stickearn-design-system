import type { Meta, StoryObj } from "@storybook/react-vite"

import { PieExample } from "@playground/charts-section"

const meta = {
  title: "Charts/Donut and pie",
  parameters: {
    docs: { description: { component: "Donut and pie charts for part to whole comparisons with a few slices." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <PieExample />,
}
