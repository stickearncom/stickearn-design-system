import type { Meta, StoryObj } from "@storybook/react-vite"

import { CodeExample } from "@playground/chat-section"

const meta = {
  title: "AI elements/Code Block",
  parameters: {
    docs: { description: { component: "Syntax highlighted code with a header, copy button and line numbers. Colours come from the syntax tokens and are for code only." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <CodeExample />,
}
