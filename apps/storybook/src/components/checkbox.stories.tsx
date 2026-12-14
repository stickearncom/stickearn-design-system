import type { Meta, StoryObj } from "@storybook/react-vite"

import { Checkbox } from "@stickearn/ui/components/checkbox"
import { Label } from "@stickearn/ui/components/label"
import { CheckboxSection } from "@playground/App"

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  argTypes: {
    checked: { control: "boolean" },
    indeterminate: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "A boolean choice. The box is 18px with a 1.5px border and a 2px radius. The click target is larger than the box. Always pair it with a label.",
      },
    },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: (args) => (
    <div className="flex items-center gap-2.5">
      <Checkbox {...args} id="terms" />
      <Label htmlFor="terms">Send me the weekly summary</Label>
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {[
        { id: "c-off", label: "Unchecked", props: {} },
        { id: "c-on", label: "Checked", props: { defaultChecked: true } },
        { id: "c-mixed", label: "Indeterminate", props: { indeterminate: true } },
        { id: "c-dis", label: "Disabled", props: { disabled: true } },
        { id: "c-dis-on", label: "Disabled and checked", props: { disabled: true, defaultChecked: true } },
        { id: "c-invalid", label: "Invalid", props: { "aria-invalid": true } },
      ].map(({ id, label, props }) => (
        <div key={id} className="flex items-center gap-2.5">
          <Checkbox id={id} {...props} />
          <Label htmlFor={id}>{label}</Label>
        </div>
      ))}
    </div>
  ),
}

export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => <CheckboxSection />,
}
