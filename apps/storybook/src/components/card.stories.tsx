import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@stickearn/ui/components/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@stickearn/ui/components/card"
import { Icon } from "@stickearn/ui/icons/icon"
import { CardSection } from "@playground/App"

const meta = {
  title: "Components/Card",
  component: Card,
  argTypes: {
    size: { control: "inline-radio", options: ["default", "sm"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "A flat container: the surface colour plus a 1px border, radius 8px. Padding is 24px (16px for size sm, used in dense app panels). Only floating layers such as menus and dialogs get a shadow.",
      },
    },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: (args) => (
    <Card {...args} className="max-w-md">
      <CardHeader>
        <CardTitle>Q3 roadside reach</CardTitle>
        <CardDescription>25 cities · Q1–Q3 2025 · Playlog panel</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" aria-label="More actions">
            <Icon name="more" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="text-body-sm text-muted-foreground">
        Reach is the share of adults who passed at least one screen in the period.
      </CardContent>
      <CardFooter className="gap-2">
        <Button>Open report</Button>
        <Button variant="outline">Export</Button>
      </CardFooter>
    </Card>
  ),
}

export const Small: Story = {
  args: { size: "sm" },
  render: Playground.render,
}

export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => <CardSection />,
}
