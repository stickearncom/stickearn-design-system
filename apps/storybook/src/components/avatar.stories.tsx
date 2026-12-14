import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@stickearn/ui/components/avatar"
import { AvatarSection } from "@playground/forms-section"

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "default", "lg"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "A person or account. Avatars are circles (one of the few full-radius shapes). Without an image, the fallback shows initials. AvatarGroup overlaps avatars with a 2px ring in the page colour.",
      },
    },
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback>AS</AvatarFallback>
    </Avatar>
  ),
}

export const WithStatus: Story = {
  render: (args) => (
    <Avatar {...args} size="lg">
      <AvatarFallback>RA</AvatarFallback>
      <AvatarBadge>
        <span className="sr-only">Online</span>
      </AvatarBadge>
    </Avatar>
  ),
}

export const Group: Story = {
  render: () => (
    <AvatarGroup>
      {["AW", "BS", "CT"].map((initials) => (
        <Avatar key={initials}>
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  ),
}

export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => <AvatarSection />,
}
