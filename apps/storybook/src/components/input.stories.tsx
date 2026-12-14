import type { Meta, StoryObj } from "@storybook/react-vite"

import { Field, FieldDescription, FieldError, FieldLabel } from "@stickearn/ui/components/field"
import { Input } from "@stickearn/ui/components/input"
import { InputSection } from "@playground/App"

const meta = {
  title: "Components/Input",
  component: Input,
  args: { placeholder: "Q3 roadside reach", "aria-label": "Report name" },
  argTypes: {
    type: { control: "select", options: ["text", "email", "password", "number", "search", "file"] },
    disabled: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "A single-line text field. 40px high, radius 4px, 1px --input border that darkens on hover. Pair it with Field for the label, hint and error. The invalid state is set with aria-invalid and uses danger-text.",
      },
    },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
}

export const WithLabelAndHint: Story = {
  render: (args) => (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="report-name">Report name</FieldLabel>
      <Input {...args} id="report-name" aria-describedby="report-name-hint" aria-label={undefined} />
      <FieldDescription id="report-name-hint">Shown in the report library.</FieldDescription>
    </Field>
  ),
}

export const Invalid: Story = {
  render: (args) => (
    <Field data-invalid="true" className="max-w-sm">
      <FieldLabel htmlFor="budget">Budget (IDR)</FieldLabel>
      <Input
        {...args}
        id="budget"
        aria-label={undefined}
        aria-invalid="true"
        aria-describedby="budget-error"
        defaultValue="-5.000.000"
      />
      <FieldError id="budget-error">Enter an amount above zero.</FieldError>
    </Field>
  ),
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Playlog Indonesia" },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
}

export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => <InputSection />,
}
