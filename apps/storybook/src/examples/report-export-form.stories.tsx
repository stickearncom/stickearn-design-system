import type { Meta, StoryObj } from "@storybook/react-vite"

import { ExampleForm } from "@playground/forms-section"

const meta = {
  title: "Examples/Report export form",
  parameters: {
    docs: { description: { component: "A complete form: fields, a multi-select combobox, radio group, native select, validation, a loading button and a toast." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Form: Story = {
  name: "Form",
  render: () => <ExampleForm />,
}
