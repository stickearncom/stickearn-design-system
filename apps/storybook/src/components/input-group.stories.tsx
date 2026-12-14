import type { Meta, StoryObj } from "@storybook/react-vite"

import { InputGroupSection } from "@playground/forms-section"

const meta = {
  title: "Components/Input Group",
  parameters: {
    docs: { description: { component: "An input with addons: icons, text, buttons or a block footer for textareas." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <InputGroupSection />,
}
