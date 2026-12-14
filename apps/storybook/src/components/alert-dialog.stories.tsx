import type { Meta, StoryObj } from "@storybook/react-vite"

import { AlertDialogSection } from "@playground/App"

const meta = {
  title: "Components/Alert Dialog",
  parameters: {
    docs: { description: { component: "A modal that interrupts the user to confirm a destructive or irreversible action. Focus is trapped inside and returns to the trigger on close. Use Dialog for everything that is not a confirmation." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = {
  name: "Examples",
  render: () => <AlertDialogSection />,
}
