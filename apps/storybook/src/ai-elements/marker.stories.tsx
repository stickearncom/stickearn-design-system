import type { Meta, StoryObj } from "@storybook/react-vite"

import { MarkerExample } from "@playground/chat-section"

const meta = {
  title: "AI elements/Marker",
  parameters: {
    docs: { description: { component: "A one-line note in the thread: a date separator, a status or an event." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <MarkerExample />,
}
