# Roadmap

Where the design system is going, in order. Each phase ends with a test that passes or fails. There are no dates yet. Dates come after the first two phases, when we know the real speed.

| Phase | Goal | Status |
|---|---|---|
| 0. Cleanup | A clean React-only repository with docs and CI | **Done** |
| 1. Multi-brand | A second product can reuse every component with only a brand file | **Done** (Playlog and a test brand) |
| 2. Shippable | Other repositories can install the packages from npm | **Published** (`0.1.2`, 2026-12-15) |
| 3. Agent-ready | POs and PMs can build prototypes with the real components | **In progress** (agent rules and starter built, PO test open) |
| 4. First consumer | A real React microfrontend runs on the package | Planned |

## Phase 0: Cleanup (done)

- Figma Code Connect and the Figma config are removed. The repository is frontend only.
- The Vue packages are removed. The workspace is React only.
- Storybook 11 documents foundations, components, charts, AI elements and guides.
- Scope renamed to `@stickearn/*`. Playlog is a brand, not a package name.
- GitHub setup added: CI, release workflow, Dependabot, issue templates, code owners (template), security policy.
- Decisions written down in [DECISIONS.md](DECISIONS.md).

## Phase 1: Multi-brand

**Why.** Today the Playlog palette and the shared tokens live in the same file. A second product would have to edit shared code. We want to add a product by adding one folder.

**Work**

1. **Split the tokens into two groups.** *Classification is done*: every token has a class in [TOKEN-CLASSIFICATION.md](../02-design/TOKEN-CLASSIFICATION.md), and `pnpm check:classification` enforces it. The moving of values is not done.
   - *Brand values*: the palette, the font family, the radius scale and the spacing scale (density). Examples: `--pl-dark-blue`, `--pl-teal`, the radius values.
   - *Semantic tokens*: the fixed names that components use: `--primary`, `--background`, `--border`, `--ring`, `--radius`, and the `ink`, `surface`, `success`, `warning` and `danger` families. These now use the neutral `--ds-` prefix (for example `--ds-border-width`, `--ds-surface-brand`).
2. **Rename the shared tokens to a neutral prefix** (`--ds-*`). *Done*, while the version is `0.x`. After the first stable release a rename breaks every product. `tokens.css` (a stale copy of `theme.css`) was deleted at the same time.
3. **Move Playlog into a brand folder**: `packages/tokens/brands/playlog/`. *Done.* A brand is scoped with `[data-brand="playlog"]` (on `<html>` or on any element), so two brands can be tested side by side in one Storybook. Playlog is also the default when no `data-brand` is set. The radius and font values now come from the brand through `--ds-radius-*` and `--ds-font-*`, so `rounded-*` and `font-*` follow the brand. Density is wired through `--ds-spacing` (see the density paragraph below).
4. **Write the brand contract**: the list of tokens every brand must define, as data. *Done:* [`brand-contract.json`](../../packages/tokens/brand-contract.json) and [BRANDS.md](../02-design/BRANDS.md).
5. **Add a brand check** (`pnpm check:brands`) that fails when a brand is missing a token, or when a text or control pair is below WCAG AA (4.5:1 for text, 3:1 for control borders and focus rings). *Done.* Playlog passes. Charts and transparent colours are not checked.
6. **Add a brand switch to Storybook** next to the light and dark switch. *Done.* The toolbar sets `data-brand` on `<html>`. The page *Foundations / Brands* shows Playlog and the test brand side by side.
7. **Add a test brand** that differs from Playlog in colour, font, radius and density. *Done.* `packages/tokens/brands/test/`: purple and orange colours, a system serif font, rounder corners, compact density. It passes `pnpm check:brands`.

**Density: proven, with limits.** `--spacing` now comes from the brand (`--ds-spacing`), so every spacing utility scales (`h-10`, `p-4`, `gap-2`, `size-5`). We changed it from 0.25rem to 0.2rem on Playlog and measured every element with a `data-slot` in every story: all 374 buttons, and every input, badge, avatar, toggle, OTP slot and sidebar item, changed height by exactly 20%. Not scaled: type sizes and line heights (the type scale is shared), 1 px borders, `max-w-*` containers, and any `--ds-*` pixel token a brand does not set itself. So density means spacing, control heights and icon sizes, not type. This is decision 11 in [DECISIONS.md](DECISIONS.md).

**Done when:** the test brand passes `pnpm check:brands`, every Storybook page looks right with it, and adding it changes no component file. *Status: met, with one honest limit.* The test brand passes the check. Adding it changed no component file. We looked at the side-by-side page (light and dark), a table, a form and a sample of stories, not all 100+ stories by eye. Step 2 (the rename) changed many component files once, because components referenced constants such as `--pl-duration-fast`. See [TOKEN-CLASSIFICATION.md](../02-design/TOKEN-CLASSIFICATION.md).

## Phase 2: Shippable

The step-by-step plan is in [PHASE-2.md](../04-verify/PHASE-2.md).

**Why.** Other repositories (microfrontends, new apps) must install the library like any other package.

**Status (2026-12-15): met. Published to npm as `0.1.2` through trusted publishing, and a fresh app installed `0.1.1` from npm and rendered a Playlog Button. Storybook is on Cloudflare Pages.**

- Done: library build, scoped precompiled CSS, dependency clean-up, fonts inside the tokens package, package check in CI, consume test, Vue + ant-design-vue leak test, release dry run. Details and limits: [PHASE-2.md](../04-verify/PHASE-2.md).
- Done since: npm trusted publishing and first release, `npm-release` reviewers, Storybook on Cloudflare Pages with crawler blocking. Open: CODEOWNERS team, and optional Cloudflare Access for Storybook ([RELEASING.md](../05-release/RELEASING.md), [REPOSITORY-SETUP.md](../06-operate/REPOSITORY-SETUP.md)).

**Done when:** a new, empty app installs `@stickearn/ui` and `@stickearn/tokens` **from npm** and renders a Button with the Playlog brand. *Status: met (2026-12-15).*

## Phase 3: Agent-ready

**Why.** POs and PMs build prototypes with AI agents. The agents need to know what components exist and how to use them. See [PROTOTYPING.md](../07-adopt/PROTOTYPING.md).

**Status (2026-12-16).** The agent rules and the starter project are built. The CDN import test failed and was replaced by a single built HTML file. It works in the Claude artifact sandbox. The test with ChatGPT and with real POs is open. The catalog waits for that test. The full plan: [PHASE-3.md](PHASE-3.md).

**Done when:** a PO ships a screen without engineer help.

## Phase 4: First consumer

- The first React microfrontend uses the package.
- Interaction tests and visual tests are added, because from now on a regression hurts a real product.

**Done when:** the remote runs on the published package, not on a copy.

## Not planned

- Figma sync or Code Connect. Code is the source of truth.
- Vue support.
- Radix UI or React Aria. Base UI only.
