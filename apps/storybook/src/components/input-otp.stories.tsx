import type { Meta, StoryObj } from "@storybook/react-vite"

import { OtpExample } from "@playground/controls-section"

const meta = {
  title: "Components/Input OTP",
  parameters: {
    docs: { description: { component: "A one-time code field with separate slots. Supports paste, masking, grouping, letters and digits, and the invalid state." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <OtpExample />,
}
