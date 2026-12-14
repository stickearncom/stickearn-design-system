import type { Meta, StoryObj } from "@storybook/react-vite"

import { SliderExample } from "@playground/controls-section"

const meta = {
  title: "Components/Slider",
  parameters: {
    docs: { description: { component: "Pick a value or a range. Arrow keys move one step, Page Up and Page Down a large step, Home and End jump to the ends." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <SliderExample />,
}
