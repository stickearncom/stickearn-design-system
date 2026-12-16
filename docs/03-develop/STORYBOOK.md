# Storybook

The documentation site for the library. It runs the real components, so what you see is what ships.

```bash
pnpm storybook          # dev server on http://localhost:6006
pnpm build:storybook    # static site in apps/storybook/storybook-static
```

## What is in it

| Section | Content |
|---|---|
| Introduction | What the library is and how to read this site |
| Guides | Getting started, consuming the library, contributing, writing stories, architecture, roadmap, decisions, token classification, brands, releasing, prototyping (rendered from the Markdown files in the repository) |
| Foundations | Colors, typography, spacing and radius, motion, icons. Generated from `packages/tokens`, so they cannot drift |
| Components | One page per component with props, variants, states and examples |
| Charts | Bar, line, area and donut charts, and the chart panel states |
| AI elements | Chat, prompt input, reasoning, tool calls, plans, queue and the other agent parts |
| Examples | Larger compositions such as a complete form |

## Toolbar and add-ons

- **Theme** (toolbar): switches light and dark by toggling the `.dark` class on `<html>`, the same switch the apps use.
- **Brand** (toolbar): Playlog or the Test demo brand. It sets `data-brand` on `<html>`. The page *Foundations / Brands* shows both side by side ([BRANDS.md](../02-design/BRANDS.md)).
- **Accessibility** panel (`@storybook/addon-a11y`): axe checks on the open story. The setting is `test: "todo"`, so violations show as warnings and do not fail the build. Change it to `"error"` when the library is clean.
- **Controls** and **Docs**: every story tagged `autodocs` gets a docs page with a props table.

## Where stories live

```
apps/storybook/
├── .storybook/        main.ts (config), preview.tsx (theme, fonts, toaster), manager.ts (brand UI)
└── src/
    ├── introduction.mdx
    ├── guides/        MDX pages that render the Markdown in /docs
    ├── foundations/   Pages generated from tokens
    ├── components/    One file per component
    ├── charts/
    ├── ai-elements/
    └── examples/
```

Stories import components from `@stickearn/ui/...`. Long composed examples come from `apps/web/src` through the `@playground` alias.

## Writing a story

Two kinds of story file exist.

**Controls story** (for core components, see `components/button.stories.tsx`): a `Meta` with `component`, `args` and `argTypes`, then named stories for the variants, sizes and states.

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge } from "@stickearn/ui/components/badge"

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "Live" },
  argTypes: { variant: { control: "select", options: ["default", "success"] } },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}
```

**Example story** (the generated files): a story that renders a composed example from the playground.

Rules:

- Title format is `Group/Name`, where the group is `Components`, `Charts`, `AI elements` or `Examples`. The sort order is set in `preview.tsx`.
- Use tokens only in story markup: no hex colours, no pixel font sizes. Use `Icon` for icons.
- Show every variant, size and state of the component, including disabled and invalid. Add a short `docs.description.component`.
- Do not wrap stories in your own theme or background. The preview decorator does it.
- A story must not call the network. Use fixed sample data.
- Add a story in the same pull request as a new component or a new variant.

## Add-ons and upgrades

- Add-ons are listed in `.storybook/main.ts`. Add one with `pnpm --filter @stickearn/storybook add -D <package>` and list it there.
- Keep all `storybook` and `@storybook/*` packages on the same version.
- Telemetry is off (`core.disableTelemetry`).

## Deploying

`pnpm build:storybook` writes a static site. CI uploads it as the `storybook-static` artifact. To publish it, serve that folder from any static host (for example GitHub Pages or an internal bucket). It needs no server.
