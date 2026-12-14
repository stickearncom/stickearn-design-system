import type { Meta, StoryObj } from "@storybook/react-vite"

import { PaginationExample } from "@playground/nav-section"

const meta = {
  title: "Components/Pagination",
  parameters: {
    docs: { description: { component: "Page links with previous and next buttons and an ellipsis for long ranges. PaginationStatus shows the position on small screens." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <PaginationExample />,
}
