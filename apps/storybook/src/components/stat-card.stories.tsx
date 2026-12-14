import type { Meta, StoryObj } from "@storybook/react-vite"

import { StatCard } from "@stickearn/ui/components/stat-card"
import { Icon } from "@stickearn/ui/icons/icon"
import { StatCardSection } from "@playground/App"

const meta = {
  title: "Components/Stat Card",
  component: StatCard,
  args: {
    label: "Media spend",
    value: "Rp 12,4 M",
    delta: "+8,2%",
    trend: "good",
    footer: "Q1–Q3 2025 · 25 cities",
    icon: <Icon name="calculator" />,
  },
  argTypes: {
    trend: { control: "inline-radio", options: ["good", "bad", "neutral"] },
    icon: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          "A KPI tile: label, value with tabular numerals, a coloured delta and a footer. Numbers always carry unit, period and source in the footer. The delta colour follows `trend` (good, bad, neutral) and is always paired with the sign.",
      },
    },
  },
} satisfies Meta<typeof StatCard>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  decorators: [(Story) => <div className="max-w-xs"><Story /></div>],
}

export const Trends: Story = {
  render: (args) => (
    <div className="grid max-w-4xl gap-4 sm:grid-cols-3">
      <StatCard {...args} trend="good" />
      <StatCard
        {...args}
        label="Impressions"
        value="48,6 M"
        delta="−3,1%"
        trend="bad"
        icon={<Icon name="eye" />}
      />
      <StatCard
        {...args}
        label="Live screens"
        value="1.284"
        delta="0,0%"
        trend="neutral"
        icon={<Icon name="tv" />}
      />
    </div>
  ),
}

export const Examples: Story = {
  parameters: { controls: { disable: true } },
  render: () => <StatCardSection />,
}
