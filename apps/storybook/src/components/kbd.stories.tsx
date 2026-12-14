import type { Meta, StoryObj } from "@storybook/react-vite"

import { KbdExample } from "@playground/display-section"

const meta = {
  title: "Components/Kbd",
  parameters: {
    docs: { description: { component: "Shows a keyboard key or a shortcut. KbdGroup keeps the keys of one shortcut together." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <KbdExample />,
}
