import type { Meta, StoryObj } from "@storybook/react-vite"

import { AspectRatioExample } from "@playground/display-section"

const meta = {
  title: "Components/Aspect Ratio",
  parameters: {
    docs: { description: { component: "Keeps its content at a fixed width to height ratio, for screen previews, maps and media." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <AspectRatioExample />,
}
