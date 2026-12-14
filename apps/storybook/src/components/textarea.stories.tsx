import type { Meta, StoryObj } from "@storybook/react-vite"

import { TextareaSection } from "@playground/forms-section"

const meta = {
  title: "Components/Textarea",
  parameters: {
    docs: { description: { component: "A multi-line text field with the same states as Input." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <TextareaSection />,
}
