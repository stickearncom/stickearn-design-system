import type { Meta, StoryObj } from "@storybook/react-vite"

import { AccordionExample } from "@playground/nav-section"

const meta = {
  title: "Components/Accordion and Collapsible",
  parameters: {
    docs: { description: { component: "Stacked sections that expand and collapse. Accordion keeps one or several panels open; Collapsible is the single-panel building block. Built on Base UI, so keyboard and ARIA behaviour come with it." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <AccordionExample />,
}
