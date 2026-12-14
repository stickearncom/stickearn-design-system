import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@stickearn/ui/components/button"
import { Icon } from "@stickearn/ui/icons/icon"
import { ButtonSection } from "@playground/App"

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          "The primary action control. Height 40px (sm 32, lg 48), radius 4px, 14px semibold label. Variant and size names match the Figma component properties exactly. Icons use the Icon component at 20px.",
      },
    },
  },
  args: { children: "Save changes" },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline", "secondary", "ghost", "destructive", "link"],
    },
    size: {
      control: "select",
      options: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
    },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {(["default", "outline", "secondary", "ghost", "destructive", "link"] as const).map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
}

export const WithIcon: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args}>
        <Icon name="plus" data-icon="inline-start" />
        New campaign
      </Button>
      <Button {...args} variant="outline" size="icon" aria-label="Delete">
        <Icon name="trash" />
      </Button>
    </div>
  ),
}

export const Disabled: Story = { args: { disabled: true } }

export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => <ButtonSection />,
}
