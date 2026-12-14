import type { Meta, StoryObj } from "@storybook/react-vite"

import { ProgressSection } from "@playground/forms-section"

const meta = {
  title: "Components/Progress and Spinner",
  parameters: {
    docs: { description: { component: "Progress shows how far a known task has got. Spinner shows that something is loading when the length is unknown." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ProgressSection />,
}
