# Stickearn Design System

A shared UI library for the Stickearn front-end team, built on shadcn/ui. Playlog (the analytics platform) is the first brand. Other Stickearn products will add their own brand and reuse the same components. Packages: `@stickearn/ui`, `@stickearn/tokens`.

## Stack

- Template: Vite (React + TypeScript)
- Base: Base UI (`@base-ui/react`). Do NOT use Radix UI or React Aria imports.
- Styling: Tailwind CSS with CSS variables as design tokens
- Structure: pnpm + Turborepo monorepo. `packages/tokens` (tokens and icon data), `packages/ui` (the React library), `apps/storybook` (documentation site) and `apps/web` (playground and shadcn CLI target).
- Documentation: Storybook 11 (`apps/storybook`). Every component has a story.

## Brand source files

All brand values live in `docs/02-design/brand/`. Read them before changing any styling.

- `docs/02-design/brand/BRAND.md`: brand rules, shadcn token mapping, component scope. Read this first.
- `packages/tokens/theme.css`: the shared part. Constants, the derived token, `@theme inline` (Tailwind names, type scale) and base rules. Same for every brand.
- `packages/tokens/brands/playlog/brand.css`: the Playlog brand. Palette, light and `.dark` colours, font, radius, density, font faces. Scoped by `data-brand="playlog"` (Playlog is also the default). `packages/ui` imports both files.
- `packages/tokens/brands/test/brand.css`: a demo brand (another colour, font, radius, density) that proves the mechanism and powers the Storybook brand switch. Not for production. Do not publish it.
- `packages/tokens/tokens.json`: the same values as data. Use it when creating Figma variables.
- `docs/02-design/brand/COMPONENT-SPECS.md`: sizes, colors and states for each in-scope component. Check it before asking a brand question. For parts it doesn’t cover (extra sizes, popups), extrapolate on the 4px grid with tokens and note the choice.

Do not invent brand values. If a value is missing, ask.

## Core principles

1. **Tokens first.** The brand look lives in CSS variables, not in component code. Never hardcode colors, radius, spacing, font sizes or shadows in a component. Use tokens (`bg-primary`, `text-muted-foreground`, `rounded-md`, and so on).
2. **We own the components.** shadcn components are copied source. Edit them directly to match the brand, but keep the public API (prop names, variant names) stable.
3. **Small, reviewable changes.** Work in batches of 3 to 4 components. Stop for review before continuing.
4. **Code is the source of truth for tokens and names** (see "Design source").

## Brand summary

- Primary: Playlog Dark Blue `#004d9f`. Accent: Playlog Green `#36f1cd`. Page ground: warm off-white `#faf9f6` (light), deep navy `#061a36` (dark).
- In dark mode, primary flips to Green with Dark Blue text.
- Font: Reddit Sans for all UI. Funnel Display only inside logos. No other fonts.
- Square-cut look: radius 4px for buttons, inputs, selects and menus; 8px for cards and dialogs; 2px for badges and checkboxes.
- Never put Green, Blue or the secondary colors as text on white or light grey. Status is always color plus a word or icon.
- Icons come from the `Icon` component only (`@stickearn/ui/icons/icon`). No other icon library. The shadcn CLI still adds Remix imports (`iconLibrary` in `components.json` has no "none" option): after `shadcn add`, replace them with `Icon` and remove `@remixicon/react` if the CLI added it back.
- Lint enforces the icon rule: `no-restricted-imports` in `packages/ui` and `apps/web` fails on `@remixicon/react` and `remixicon` imports.
- Interactive controls use the pointer cursor via the base rule in globals.css.

## Token rules

- The shadcn variable names stay as they are. Playlog values are assigned to them using the mapping table in `docs/02-design/brand/BRAND.md`. Important: shadcn's `--accent` is the hover fill (Playlog `surface-hover`), not Playlog Green. Playlog Green is `--ds-brand-accent`.
- Shared tokens with no shadcn equivalent are prefixed `--ds-` and exposed to Tailwind without the prefix (`bg-surface-brand`, `text-ink-heading`, `bg-success-surface`, `text-danger-text`).
- Components use semantic tokens only, never the raw palette (`--pl-dark-blue` and similar).
- Adding a token: add it to `tokens.json`; set its value in `brands/playlog/brand.css` (a brand value) or in `theme.css` (a `constant` or `derived` token); expose it in `@theme inline` (in `theme.css`); give it a class in `packages/tokens/token-classification.json` (`pnpm check:classification` fails without one, and `pnpm check:brands` fails if a brand does not set it; the classes are in `docs/02-design/TOKEN-CLASSIFICATION.md`), and note it in `docs/02-design/brand/BRAND.md`.
- Dark mode uses the `.dark` class.
- Do not build token names from strings in code (`var(--ds-${name})`). A rename cannot find them. In Foundations stories use `tokenVar()` from `foundations/tokens.ts`.

## Component rules

- Components live in `packages/ui/src/components`. Add new ones with `npx shadcn@latest add <name>`, then customize.
- Radius is per component, not a single value. After adding a component, check its radius classes against the rules above (shadcn's defaults differ from Playlog's).
- Variants use `cva`. Variant and size names must match Figma component property names exactly (for example `variant: default | secondary | outline | ghost | destructive`, `size: sm | default | lg`).
- Control height: 40px default, 32px for `sm`.
- Every component must support: keyboard navigation, a visible focus ring (2px solid `--ring`, 2px offset), a disabled state (40% opacity), and dark mode.
- Keep Base UI behavior intact. Change styling and composition, not accessibility behavior.
- Mark brand-specific changes with a short comment so we can re-apply them when pulling shadcn updates.
- In scope: Button, Input, Select, Checkbox, Switch, Badge, Tabs, Alert, Card, StatCard, DataTable, BarChart, Sidebar. Marketing and document components (Hero, Slide, Letterhead and similar) are out of scope for now.

## Design source

The design team designs in Figma. This repository is frontend only: there is no Figma sync, no Figma MCP writing and no Code Connect. Tokens and names in code are the source of truth. Do not read from or write to Figma from here.

## Workflow

1. Put the font files in the app's `apps/web/public/fonts/` folder (names are listed at the end of `docs/02-design/brand/BRAND.md`).
2. Import `@stickearn/tokens/theme.css` and a brand file (`@stickearn/tokens/brands/playlog/brand.css`) in the library's global stylesheet. Check the app in light and dark.
3. Customize core components: Button, Input, Card, Badge.
4. Review in the playground: every variant and state, light and dark.
5. Mirror tokens and the approved components into Figma.
6. Expand to the remaining components in batches.

## Commands

- Install: `pnpm install`
- Dev (playground): `pnpm dev` (run from the repo root; Turborepo starts `apps/web`)
- Build: `pnpm build`
- Lint / typecheck: `pnpm lint` / `pnpm typecheck` (`pnpm lint` also runs `pnpm check:type-tokens`: every type token in `tokens.json` needs size, line height, weight and, if set, letter spacing in `globals.css`. It also runs `pnpm check:hardcoded`: it fails on hex colours, `rgb()`-style functions, arbitrary colour classes and fixed arbitrary sizes such as `w-[24px]` in `packages/ui`, `apps/web` and the non-Foundations stories. If a raw value is truly needed, add an entry with a reason to `ALLOW` in `scripts/check-hardcoded-values.mjs`; do not work around the check)
- CI (`.github/workflows/ci.yml`) runs `pnpm lint`, `pnpm typecheck` and `pnpm build` on every pull request; the type-token check and the Remix import block run inside `pnpm lint`.
- Add a component: `pnpm dlx shadcn@latest add <name> -c apps/web` (run from the repo root; components are written into `packages/ui/src/components`)
- Global stylesheet: `packages/ui/src/styles/globals.css`
- Fonts: `apps/web/public/fonts/`

## Storybook

- Run: `pnpm storybook` (port 6006). Build: `pnpm build:storybook`. Guide: `docs/03-develop/STORYBOOK.md`.
- Every new component, and every new variant or state, needs a story in `apps/storybook/src/components` (or `charts`, `ai-elements`, `examples`) in the same change. Show all variants, sizes and states, including disabled and invalid.
- Story rules: tokens only, `Icon` only, fixed sample data, no custom theme wrappers (the preview decorator sets light and dark).
- Foundations pages (`src/foundations`) read `tokens.json`, `token-classification.json` and `theme.css`. After a token change, check them. Do not copy token values into a story.
- Long composed examples live in `apps/web/src` and are exported. Stories import them through the `@playground` alias.
- Keep all `storybook` and `@storybook/*` packages on the same version.

## Distribution and releases

The packages are published on **public npm** under `@stickearn`, with npm trusted publishing (OIDC, no npm token). Apps inside this monorepo use `workspace:*` and the source files (`docs/01-plan/DECISIONS.md`, `docs/05-release/RELEASING.md`).

- Do not publish, do not change the release workflow, the `npm-release` environment or `RELEASE_ENABLED`, and never approve a release, without asking.
- Every `Portal` in `packages/ui` needs `data-slot="<name>-portal"` (the published CSS is scoped to it; `pnpm lint` checks this). Never use absolute `/fonts/...` URLs: brand fonts live next to the brand CSS.
- `pnpm check:package` packs both packages and checks the files (no test brand, no secrets, no internal hosts, every export built). Run it after `pnpm build`.
- When you change `packages/ui` or `packages/tokens`, add a changeset (`pnpm changeset`). A token, prop or variant rename is a **major** change: do not do it without asking.
- The built packages and this repository are public. Never put secrets, API URLs, internal host names, real customer data or business logic in this repository, in stories, or in the playground. Use fake sample data.

## Multi-brand rules (Phase 1 is done)

- Do not put anything Playlog-specific into a shared component. Colour, font, radius and density belong to the brand layer.
- Components use semantic tokens only. They never reference the Playlog palette (`--pl-dark-blue` and similar).
- Shared tokens use `--ds-`. `--pl-` is only for the Playlog palette and Playlog-only tokens (see `docs/02-design/TOKEN-CLASSIFICATION.md`). Do not add a `--pl-` token for a shared concern.
- Density comes from `--ds-spacing`: use Tailwind spacing utilities (`h-10`, `p-4`, `gap-2`) so a brand can scale them. Do not hardcode fixed sizes. Type sizes do not scale with density.

Roadmap and decisions: `docs/01-plan/ROADMAP.md`, `docs/01-plan/DECISIONS.md`. How POs prototype with agents: `docs/07-adopt/PROTOTYPING.md`.

## Do not

- Do not hardcode brand values in components.
- Do not rename variants or props without updating Figma and the docs.
- Do not mix Radix or React Aria into this library.
- Do not rename shadcn token variables.
- Do not use any font other than Reddit Sans (and Funnel Display inside logos).
- Do not run large changes across many components in one pass. Ask first.
- Do not put secrets or internal details in this repository (the packages and this repository are public).
