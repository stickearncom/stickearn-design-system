import type { Meta, StoryObj } from "@storybook/react-vite"

import { Label } from "@stickearn/ui/components/label"
import { Switch } from "@stickearn/ui/components/switch"
import { SwitchSection } from "@playground/App"

const meta = {
  title: "Components/Switch",
  component: Switch,
  argTypes: {
    size: { control: "inline-radio", options: ["default", "sm"] },
    disabled: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "An on or off setting that takes effect at once. Track 36 by 20px (sm 28 by 16), fully rounded. Use Checkbox when the choice is submitted later with a form.",
      },
    },
  },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: (args) => (
    <div className="flex items-center gap-2.5">
      <Switch {...args} id="alerts" />
      <Label htmlFor="alerts">Data alerts</Label>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-2.5">
        <Switch id="s-default" defaultChecked />
        <Label htmlFor="s-default">Default</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Switch id="s-sm" size="sm" defaultChecked />
        <Label htmlFor="s-sm">Small</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Switch id="s-dis" disabled />
        <Label htmlFor="s-dis">Disabled</Label>
      </div>
    </div>
  ),
}

export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => <SwitchSection />,
}
