import type { Meta, StoryObj } from "@storybook/react-vite"

import { ButtonGroupExample } from "@playground/controls-section"

const meta = {
  title: "Components/Button Group",
  parameters: {
    docs: { description: { component: "Joins related buttons, inputs and selects into one control. Outline buttons share an edge; filled buttons are split by a page-colour divider." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ButtonGroupExample />,
}
