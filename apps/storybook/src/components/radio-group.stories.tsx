import type { Meta, StoryObj } from "@storybook/react-vite"

import { RadioSection } from "@playground/forms-section"

const meta = {
  title: "Components/Radio Group",
  parameters: {
    docs: { description: { component: "Pick exactly one option from a short list. Circles are the one place where full radius is used, because the circle is how a radio is recognised." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <RadioSection />,
}
