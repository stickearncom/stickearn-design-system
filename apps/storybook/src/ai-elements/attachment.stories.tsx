import type { Meta, StoryObj } from "@storybook/react-vite"

import { AttachmentExample } from "@playground/chat-section"

const meta = {
  title: "AI elements/Attachment",
  parameters: {
    docs: { description: { component: "Files and images attached to a message, with media, title, description and actions." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <AttachmentExample />,
}
