import type { Meta, StoryObj } from "@storybook/react-vite"

import { SkeletonSection } from "@playground/App"

const meta = {
  title: "Components/Skeleton",
  parameters: {
    docs: { description: { component: "A placeholder block that shows the shape of content while it loads." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <SkeletonSection />,
}
