import type { Meta, StoryObj } from "@storybook/react-vite"

import { Alert, AlertDescription, AlertTitle } from "@stickearn/ui/components/alert"
import { Badge } from "@stickearn/ui/components/badge"
import { Button } from "@stickearn/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@stickearn/ui/components/card"
import { Checkbox } from "@stickearn/ui/components/checkbox"
import { Input } from "@stickearn/ui/components/input"
import { Label } from "@stickearn/ui/components/label"
import { Switch } from "@stickearn/ui/components/switch"

import { Code, Lead, Note, PageHeading, SectionHeading } from "./doc-kit"

const meta = {
  title: "Foundations/Brands",
  parameters: { layout: "fullscreen" },
  tags: ["!autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** The same components, with no brand-specific code. Only the surrounding data-brand differs. */
function Sample() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button>Save changes</Button>
        <Button variant="outline">Cancel</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Delete</Button>
        <Button size="sm">Small</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>
      <div className="flex max-w-xs flex-col gap-2">
        <Label htmlFor="brand-sample-email">Email</Label>
        <Input id="brand-sample-email" placeholder="name@example.com" />
      </div>
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-2">
          <Checkbox id="brand-sample-check" defaultChecked />
          <Label htmlFor="brand-sample-check">Remember me</Label>
        </span>
        <Switch defaultChecked aria-label="Notifications" />
      </div>
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>The same Alert component in this brand.</AlertDescription>
      </Alert>
      <Card>
        <CardHeader>
          <CardTitle>Card title</CardTitle>
          <CardDescription>Card description in the brand font.</CardDescription>
        </CardHeader>
        <CardContent>Card content. Radius, spacing and colour come from the brand.</CardContent>
      </Card>
    </div>
  )
}

function Panel({ brand, title }: { brand: string; title: string }) {
  return (
    <section data-brand={brand} className="flex flex-col gap-4 rounded-lg border-(length:--ds-border-width) border-border bg-background p-6 font-sans text-foreground">
      <h2 className="text-h2 font-bold text-ink-heading">{title}</h2>
      <Sample />
    </section>
  )
}

export const SideBySide: Story = {
  name: "Side by side",
  render: () => (
    <div className="mx-auto flex max-w-6xl flex-col gap-3 p-8">
      <PageHeading>Brands</PageHeading>
      <Lead>
        A brand gives values to the token names: colour, font, radius and density. The two panels below hold the same
        components. Only the <Code>data-brand</Code> attribute around them differs. Use the Brand switch in the toolbar to
        change the brand of the whole page.
      </Lead>
      <Note>
        Overlays (dialogs, menus, tooltips) render at the end of the page, outside these panels, so they follow the
        toolbar brand and not the panel. Test overlays with the toolbar switch. The Test brand is a demo, not a product.
      </Note>
      <SectionHeading>Playlog and Test</SectionHeading>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel brand="playlog" title="Playlog" />
        <Panel brand="test" title="Test (compact, serif, rounder)" />
      </div>
    </div>
  ),
}
