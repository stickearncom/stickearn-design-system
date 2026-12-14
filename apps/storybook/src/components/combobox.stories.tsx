import type { Meta, StoryObj } from "@storybook/react-vite"

import { ComboboxSection } from "@playground/forms-section"

const meta = {
  title: "Components/Combobox",
  parameters: {
    docs: { description: { component: "A text input with a filtered list. Supports a single value, multiple values as chips, an empty state and the invalid and disabled states." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <ComboboxSection />,
}
