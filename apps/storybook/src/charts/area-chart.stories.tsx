import type { Meta, StoryObj } from "@storybook/react-vite"

import { AreaExample } from "@playground/charts-section"

const meta = {
  title: "Charts/Area chart",
  parameters: {
    docs: { description: { component: "Area charts for cumulative or stacked values over time." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <AreaExample />,
}
