import type { Meta, StoryObj } from "@storybook/react-vite"

import { BarChartSection } from "@playground/App"
import { BarExample } from "@playground/charts-section"

const meta = {
  title: "Charts/Bar chart",
  parameters: {
    docs: { description: { component: "Bar charts on Recharts with the Playlog series colours, interactive legend, tooltip and direct labels. Series use chart-1 to chart-8 in order." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const CardWithABarChart: Story = {
  name: "Card with a bar chart",
  render: () => <BarChartSection />,
}

export const Variants: Story = {
  name: "Variants",
  render: () => <BarExample />,
}
