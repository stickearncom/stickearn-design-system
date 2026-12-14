import type { Meta, StoryObj } from "@storybook/react-vite"

import { TableSection } from "@playground/App"

const meta = {
  title: "Components/Table",
  parameters: {
    docs: { description: { component: "The DataTable building blocks: header, body, footer, caption, numeric columns and an empty state. Sorting and paging are added by the app." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <TableSection />,
}
