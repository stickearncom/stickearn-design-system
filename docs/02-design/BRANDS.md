# Brands

A brand is one folder: `packages/tokens/brands/<name>/brand.css`. It gives values to the token names. Components only use the names, so a new brand needs no component change. Today only `playlog` exists.

## What a brand may change

Four things: **colour, font, radius, density**. It may not change token names, component structure or accessibility rules. Which token belongs to which group: [TOKEN-CLASSIFICATION.md](TOKEN-CLASSIFICATION.md).

## The contract

The contract is data, so a check can enforce it:

- [`token-classification.json`](../../packages/tokens/token-classification.json) says which tokens are brand values.
- [`brand-contract.json`](../../packages/tokens/brand-contract.json) says which classes a brand must set, and which colour pairs must have enough contrast.

A brand must set:

| Where | What |
|---|---|
| Light block | Every `semantic-color`, `axis-font`, `axis-radius` and `axis-density` token |
| Dark block | Every `semantic-color` token |
| Selectors | `[data-brand="<name>"]` (light), `.dark [data-brand="<name>"]` and `[data-brand="<name>"].dark` (dark) |

A brand may also set a `palette` (raw colours, not used by components) and `playlog-only`-style tokens of its own. A brand must not set a `constant` or `derived` token. Those live in `theme.css`.

## Contrast

`pnpm check:brands` computes WCAG contrast for the pairs listed in `brand-contract.json`, in light and in dark:

- **Text pairs: 4.5 to 1.** For example `--foreground` on `--background`, `--primary-foreground` on `--primary`, the status text colours on their surfaces and on the page, link colour, code syntax colours on the code background.
- **Control pairs: 3 to 1.** The input border and the focus ring on the page and on cards.

Run `pnpm check:brands --list` to see every pair, closest to its limit first. To add a pair, add it to `brand-contract.json`.

**Not checked:** charts and other graphics, colours with transparency or `color-mix` (for example hover states other than the primary one, scrims and shadows), and anything a person has to judge by eye. A pair whose value is not a plain colour is printed as "not checked", never skipped silently.

## Add a brand

1. Copy `packages/tokens/brands/playlog` to `packages/tokens/brands/<name>`.
2. In `brand.css`, replace `playlog` in the three selectors with `<name>`.
3. Change the values: colours (light and dark), `--ds-font-*` (and the `@font-face` rules), `--radius` and `--ds-radius-*`, `--ds-space-*`, control and icon sizes. Delete the Playlog palette and the `--pl-*` tokens, or replace them with your own.
4. Run `pnpm check:brands` and `pnpm check:classification`. Fix what they report.
5. In an app, import `@stickearn/tokens/theme.css` and `@stickearn/tokens/brands/<name>/brand.css`. Set `data-brand="<name>"` on `<html>`, or on one element to use the brand only there.

## The Test brand and the Storybook switch

`packages/tokens/brands/test/brand.css` is a demo brand. It has purple and orange colours (blues turned to purple, greens to orange, status colours kept), a system serif font, rounder corners and compact density (`--ds-spacing: 0.2rem`). It passes `pnpm check:brands`. It exists to prove the mechanism and is **not for production**.

- **Toolbar:** the Brand switch in Storybook sets `data-brand` on `<html>`. It is next to the light and dark switch.
- **Side by side:** *Foundations / Brands* shows the same components under `data-brand="playlog"` and `data-brand="test"`.
- **Overlays:** dialogs, menus and tooltips render at the end of the page, outside a nested `data-brand` element, so they follow the page brand and not the panel. Test overlays with the toolbar switch.
- **The Foundations pages** read `tokens.json`, which holds the Playlog values only. Under the Test brand they still show Playlog numbers.
- **Kept out of the npm package.** `@stickearn/tokens` lists `brands/playlog` only in `files`, and `pnpm check:package` fails if another brand is packed. The published `@stickearn/ui/styles.css` contains the Playlog brand only. A second product brand needs its own scoped stylesheet (see [PHASE-2.md](../04-verify/PHASE-2.md#limits-known-not-fixed)).

## Density

A brand sets `--ds-spacing`. Control heights, padding, gaps and icon sizes follow it, because components use Tailwind spacing utilities. Type sizes, 1 px borders and `max-w-*` containers do not. A brand that sets `--ds-control-height`, `--ds-control-height-sm` and `--ds-icon-size` should keep them consistent with its spacing (the Test brand uses `calc(var(--ds-spacing) * 10)` and so on). Measured results: [ROADMAP.md](../01-plan/ROADMAP.md#phase-1-multi-brand).
