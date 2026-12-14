import type { Meta, StoryObj } from "@storybook/react-vite"

import { CalendarStates } from "@playground/date-section"

const meta = {
  title: "Components/Calendar",
  parameters: {
    docs: { description: { component: "A month grid built on react-day-picker, with single, multiple and range selection, week numbers and disabled days." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const States: Story = {
  name: "States",
  render: () => <CalendarStates />,
}
