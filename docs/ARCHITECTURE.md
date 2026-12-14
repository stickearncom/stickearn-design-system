# Architecture

How the workspace is put together, how a design decision reaches a screen, and which rules keep the pieces honest.

## Workspace layout

```
stickearn-design-system/
├── apps/
│   ├── storybook/        @stickearn/storybook   The documentation site: foundations, components, guides
│   └── web/              web                    Playground app: every component on one page, and the shadcn CLI target
├── packages/
│   ├── tokens/           @stickearn/tokens      Design tokens as data and CSS, plus the icon data (no React)
│   └── ui/               @stickearn/ui          The React component library (shadcn/ui on Base UI)
├── docs/                 Architecture, roadmap, decisions, guides, brand rules and component specs
├── scripts/              Repository checks (type-token check, hardcoded-value check)
├── .changeset/           Changesets config (release notes and versions)
└── .github/              CI and release workflows, Dependabot, issue and pull request templates, code owners
```

## The three layers

The system has three layers. Each layer only knows the one below it.

| Layer | What it holds | Who changes it |
|---|---|---|
| **Brand file** (one per product) | Palette, font family, radius, density (spacing scale), and the value of each token in light and dark mode | The product team. System owners review it |
| **Semantic tokens** | The fixed names: `--primary`, `--background`, `--border`, `--ring`, `--radius`, and the `ink`, `surface`, `success`, `warning`, `danger` families | System owners only. Renaming one breaks every product |
| **Components** | Button, Dialog, Table, charts, AI elements. They use token names only | System owners |

A brand gives values to the token names. Components only use the names, never raw colours. So the same component looks right in every brand.

**Add a new product (target flow):** copy the Playlog brand folder, set the new colours, font, radius and density, run the brand check (fails on a missing token or on contrast below WCAG AA), look at every component in Storybook with the new brand. No component code changes.

**Where we are.** Only the Playlog brand exists. It lives in `packages/tokens/brands/playlog/brand.css`. The shared names, constants and Tailwind mapping are in `theme.css`. Playlog is also the default brand when no `data-brand` is set. The brand contract and `pnpm check:brands` exist ([BRANDS.md](BRANDS.md)). A Test brand (`brands/test`, a demo) and a Storybook brand switch exist to prove it ([Phase 1](ROADMAP.md#phase-1-multi-brand)).

**Density.** A brand sets `--ds-spacing`. Spacing, control heights and icon sizes scale with it. Type sizes do not (one shared type scale). Measured in Phase 1.

## Who uses what

| Person | What they use |
|---|---|
| Engineer (microfrontend or new app) | npm packages (built and tested locally, not published yet) |
| Designer | Storybook |
| PO or PM | Storybook, and their own agent ([PROTOTYPING.md](PROTOTYPING.md)) |
| Agent | The component catalog, rules file and starter template (Phase 3) |

## Dependency direction

```
@stickearn/tokens  ←  @stickearn/ui  ←  apps/web
                                    ←  apps/storybook   (also reads tokens directly for the Foundations pages)
```

- `tokens` knows nothing about React. Any app, remote or tool can import `@stickearn/tokens/theme.css`.
- `ui` depends on `tokens` and on nothing in `apps/`.
- Apps depend on `ui`. `apps/storybook` imports the long, composed examples from `apps/web/src` through the `@playground` alias, so there is one copy of each example.

## From design to a screen

1. **The design team's Figma variables** are the design reference. Their names mirror the CSS variable names. This repository does not sync with Figma.
2. **`packages/tokens/tokens.json`** holds the same values as data. **`brands/playlog/brand.css`** holds the brand values as CSS variables (light, `.dark`). **`theme.css`** holds the shared constants and the Tailwind `@theme inline` block.
3. **`packages/ui`** components use semantic tokens only (`bg-primary`, `text-muted-foreground`). The brand look lives in the variables, not in component code.
4. **Storybook** renders the real components and reads `tokens.json` and `theme.css` for the Foundations pages, so those pages cannot drift from the code.
Code is the source of truth for token values and names.

## Tokens

| File | Role |
|---|---|
| `packages/tokens/tokens.json` | Values as data (palette, light and dark colours, type, radius, spacing, motion, shadows, `figmaOnly`) |
| `packages/tokens/brand-contract.json` | What a brand must set, and the colour pairs that need contrast. Details: [BRANDS.md](BRANDS.md) |
| `packages/tokens/token-classification.json` | The class of every token: palette, semantic colour, axis, constant, derived or Playlog-only |
| `packages/tokens/theme.css` | The shared part: constants, `@theme inline`, base rules. Same for every brand |
| `packages/tokens/brands/playlog/brand.css` | The Playlog brand: palette, colours, font, radius, density, font faces. `packages/ui/src/styles/globals.css` imports it with `theme.css` |
| `packages/tokens/icons/*` | Icon path data, generated from the design system |

Rules (the full version is in `docs/brand/BRAND.md`):

- shadcn variable names stay as they are. Playlog values are assigned to them. shadcn's `--accent` is the hover fill, not Playlog Green (that is `--ds-brand-accent`).
- Shared tokens with no shadcn equivalent are prefixed `--ds-` and exposed to Tailwind without the prefix (`bg-surface-brand`).
- Dark mode is the `.dark` class on `<html>`.
- Adding a token: add it to `tokens.json`, set the value in the brand file (or in `theme.css` for a constant), expose it in `@theme inline`, give it a class, and note it in `docs/brand/BRAND.md`.

## Components

- `packages/ui/src/components/*.tsx` are shadcn components copied into the repo and restyled. We own them. Public API (prop and variant names) stays stable and matches the Figma component properties.
- Behaviour comes from **Base UI** (`@base-ui/react`). Do not mix in Radix or React Aria.
- Variants use `cva`. Class merging uses the brand-aware `cn` in `lib/utils.ts`, which knows the brand type scale (`text-label`, `text-body-sm`).
- Brand-specific edits carry a `Playlog:` comment so they can be re-applied after a shadcn update.
- Icons come from `Icon` only (`src/icons/icon.tsx`). ESLint blocks Remix and other icon imports.

## Quality gates

| Check | Command | What it enforces |
|---|---|---|
| Type tokens | `pnpm check:type-tokens` | Every type token in `tokens.json` has size, line height, weight and letter spacing in the stylesheet, and the other way round |
| Hardcoded values | `pnpm check:hardcoded` | No hex colours, colour functions, arbitrary colour classes or fixed arbitrary sizes (`w-[24px]`) in `packages/ui`, `apps/web` and the non-Foundations stories. Exceptions are listed with a reason in `scripts/check-hardcoded-values.mjs`. It does not see inline style numbers |
| Token classes | `pnpm check:classification` | Every token has a class in `token-classification.json` and is set in the right file (constants in `theme.css`, brand values in a brand file), every semantic colour also exists in the brand's dark block, and planned new names do not collide |
| Brands | `pnpm check:brands` | Every brand sets every required token, uses the right selectors, and passes WCAG AA contrast (4.5:1 text, 3:1 control borders and focus rings) in light and dark |
| Lint | `pnpm lint` | ESLint (hooks, TypeScript, no icon libraries, Storybook rules) plus the type-token, hardcoded-value, token-classification and brand checks |
| Types | `pnpm typecheck` | `tsc --noEmit` in every package, including all stories |
| Build | `pnpm build` | Builds the playground and the static Storybook |

CI (`.github/workflows/ci.yml`) runs lint, typecheck and build on every pull request and uploads the static Storybook as an artifact. It has no secrets.

The release workflow (`.github/workflows/release.yml`) is separate. It is the only workflow with a secret, runs on `main` only, and stays off until Phase 2 ([RELEASING.md](RELEASING.md)).

`main` is protected by a branch ruleset (pull request, approval, passing CI, code owners). Setup: [REPOSITORY-SETUP.md](REPOSITORY-SETUP.md).
