import type { Meta, StoryObj } from "@storybook/react-vite"

import { PromptInputExample } from "@playground/chat-section"

const meta = {
  title: "AI elements/Prompt Input",
  parameters: {
    docs: { description: { component: "The message composer with attachments, a model selector slot and a submit button that shows idle, streaming and error states." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <PromptInputExample />,
}
