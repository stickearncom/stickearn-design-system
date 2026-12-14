import type { Meta, StoryObj } from "@storybook/react-vite"

import { LineExample } from "@playground/charts-section"

const meta = {
  title: "Charts/Line chart",
  parameters: {
    docs: { description: { component: "Line charts with distinct point shapes per series, so colour is never the only cue." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <LineExample />,
}
