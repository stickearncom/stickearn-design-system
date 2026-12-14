import type { Meta, StoryObj } from "@storybook/react-vite"

import { FieldSection } from "@playground/forms-section"

const meta = {
  title: "Components/Field and Label",
  parameters: {
    docs: { description: { component: "Wraps a control with its label, description and error message, and wires the ids for assistive technology. FieldSet and FieldGroup arrange several fields." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <FieldSection />,
}
