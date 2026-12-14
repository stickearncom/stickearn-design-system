import type { Meta, StoryObj } from "@storybook/react-vite"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@stickearn/ui/components/tabs"
import { TabsSection } from "@playground/App"

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
  args: { defaultValue: "coverage" },
  parameters: {
    docs: {
      description: {
        component:
          "Switch between views of the same content. The default list is a segmented control on surface-sunken. The line variant is the Playlog tab row: gap 24px, a 1px rule, and a 2px ink-heading underline on the active tab (not Green, which fails contrast).",
      },
    },
  },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

const PANELS = [
  ["coverage", "Coverage", "Share of the city population that passed at least one screen."],
  ["spending", "Spending", "Media spend per city and product line."],
  ["performance", "Performance", "Impressions, reach and frequency over time."],
] as const

function Demo({ variant, ...props }: { variant: "default" | "line" } & React.ComponentProps<typeof Tabs>) {
  return (
    <Tabs {...props} className="max-w-xl">
      <TabsList variant={variant}>
        {PANELS.map(([value, label]) => (
          <TabsTrigger key={value} value={value}>
            {label}
          </TabsTrigger>
        ))}
        <TabsTrigger value="archived" disabled>
          Archived
        </TabsTrigger>
      </TabsList>
      {PANELS.map(([value, , text]) => (
        <TabsContent key={value} value={value} className="text-body-sm text-muted-foreground">
          {text}
        </TabsContent>
      ))}
    </Tabs>
  )
}

export const Playground: Story = {
  render: (args) => <Demo variant="default" {...args} />,
}

export const Line: Story = {
  render: (args) => <Demo variant="line" {...args} />,
}

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => <Demo variant="line" {...args} />,
}

export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => <TabsSection />,
}
