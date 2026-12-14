import type { Meta, StoryObj } from "@storybook/react-vite"

import { RealisticExample } from "@playground/controls-section"

const meta = {
  title: "Examples/Campaign filters",
  parameters: {
    docs: { description: { component: "A card that combines a button group, a dropdown, a range slider and an OTP field in one realistic panel." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Card: Story = {
  name: "Card",
  render: () => <RealisticExample />,
}
