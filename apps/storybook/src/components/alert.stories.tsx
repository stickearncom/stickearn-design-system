import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@stickearn/ui/components/alert"
import { Button } from "@stickearn/ui/components/button"
import { Icon } from "@stickearn/ui/icons/icon"
import { AlertSection } from "@playground/App"

const meta = {
  title: "Components/Alert",
  component: Alert,
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "info", "success", "warning", "destructive"],
    },
  },
  args: { variant: "info" },
  parameters: {
    docs: {
      description: {
        component:
          "A message that stays in the page flow. Status alerts use the *-surface fill with *-text words and an icon; the neutral alert is a card with a border. Use Toast for short confirmations and Alert Dialog for decisions.",
      },
    },
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: (args) => (
    <Alert {...args} className="max-w-xl">
      <Icon name="info" />
      <AlertTitle>Data refreshes monthly</AlertTitle>
      <AlertDescription>
        Reach figures are updated on the fifth working day. Q3 2025 is final.
      </AlertDescription>
    </Alert>
  ),
}

export const Variants: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col gap-3">
      <Alert>
        <Icon name="info" />
        <AlertTitle>Default</AlertTitle>
        <AlertDescription>A neutral message on a card.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <Icon name="info" />
        <AlertTitle>Info</AlertTitle>
        <AlertDescription>The panel was updated on 30 September.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <Icon name="check" />
        <AlertTitle>Success</AlertTitle>
        <AlertDescription>Your export is ready to download.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <Icon name="warning" />
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>Two cities have no data for this period.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <Icon name="alert-circle" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>We could not load the report. Try again.</AlertDescription>
      </Alert>
    </div>
  ),
}

export const WithAction: Story = {
  render: () => (
    <Alert variant="warning" className="max-w-xl">
      <Icon name="warning" />
      <AlertTitle>Session expires soon</AlertTitle>
      <AlertDescription>Sign in again to keep your filters.</AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline">
          Sign in
        </Button>
      </AlertAction>
    </Alert>
  ),
}

export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => <AlertSection />,
}
