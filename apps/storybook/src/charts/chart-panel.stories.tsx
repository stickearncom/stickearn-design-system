import type { Meta, StoryObj } from "@storybook/react-vite"

import { StatesExample } from "@playground/charts-section"

const meta = {
  title: "Charts/Chart panel states",
  parameters: {
    docs: { description: { component: "ChartPanel wraps a chart with a title, loading, empty and error states and an optional data table." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const States: Story = {
  name: "States",
  render: () => <StatesExample />,
}
