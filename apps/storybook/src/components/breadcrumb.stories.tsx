import type { Meta, StoryObj } from "@storybook/react-vite"

import { PageHeaderExample } from "@playground/nav-section"

const meta = {
  title: "Components/Breadcrumb",
  parameters: {
    docs: { description: { component: "Shows where the page sits in the product. The last item is the current page. A hidden-levels menu uses the ellipsis with a Dropdown Menu." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const PageHeader: Story = {
  name: "Page header",
  render: () => <PageHeaderExample />,
}
