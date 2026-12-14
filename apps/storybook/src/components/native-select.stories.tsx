import type { Meta, StoryObj } from "@storybook/react-vite"

import { NativeSelectSection } from "@playground/forms-section"

const meta = {
  title: "Components/Native Select",
  parameters: {
    docs: { description: { component: "A styled native select element, best for long lists on mobile and for plain forms." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <NativeSelectSection />,
}
