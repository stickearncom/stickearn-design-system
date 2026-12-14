import type { Meta, StoryObj } from "@storybook/react-vite"

import { Badge } from "@stickearn/ui/components/badge"
import { Icon } from "@stickearn/ui/icons/icon"
import { BadgeSection } from "@playground/App"

const VARIANTS = [
  "default",
  "secondary",
  "info",
  "success",
  "warning",
  "destructive",
  "accent",
  "outline",
  "ghost",
  "link",
] as const

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "Live" },
  argTypes: {
    variant: { control: "select", options: VARIANTS },
  },
  parameters: {
    docs: {
      description: {
        component:
          "A small label for status or category. 22px high, radius 2px, 12px semibold. Status is always colour plus a word or an icon, never colour alone. Use the *-text and *-surface pairs for status variants.",
      },
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {VARIANTS.map((variant) => (
        <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
}

export const WithIcon: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge {...args} variant="success">
        <Icon name="check" />
        Delivered
      </Badge>
      <Badge {...args} variant="warning">
        <Icon name="warning" />
        Delayed
      </Badge>
      <Badge {...args} variant="destructive">
        <Icon name="alert-circle" />
        Failed
      </Badge>
    </div>
  ),
}

export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => <BadgeSection />,
}
