import type { Meta, StoryObj } from "@storybook/react-vite"

import { PickerExamples, DrawerRecipe } from "@playground/date-section"

const meta = {
  title: "Components/Date Picker",
  parameters: {
    docs: { description: { component: "A trigger button that opens a Calendar in a popover, for one date or a range with presets. It can also be shown inside a Drawer on small screens." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <PickerExamples />,
}

export const InADrawer: Story = {
  name: "In a drawer",
  render: () => <DrawerRecipe />,
}
