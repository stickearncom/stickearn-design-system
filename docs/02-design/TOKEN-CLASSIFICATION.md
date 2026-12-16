# Token classification

This is step 1 of [Phase 1](../01-plan/ROADMAP.md#phase-1-multi-brand). Before we split brand values from shared tokens, every token gets one class. The classes are data, in [`packages/tokens/token-classification.json`](../../packages/tokens/token-classification.json). `pnpm check:classification` (part of `pnpm lint`) fails when a token has no class, when an entry points to a token that is set nowhere, or when a token is set in the wrong file. The command also prints the counts, so this page has none.

## The classes

| Class | Meaning | Who sets the value |
|---|---|---|
| `palette` | Raw brand colours, such as `--pl-dark-blue` | One brand. Brand file only |
| `semantic-color` | Names components use, such as `--primary`, `--background`, `--ds-surface-brand`, the `success`, `warning`, `danger` and `info` families, `chart-*`, `sidebar-*` | Each brand, for light and dark |
| `axis-font` | Font families | Each brand |
| `axis-radius` | Corner radius | Each brand |
| `axis-density` | Spacing scale, control heights, icon size | Each brand |
| `constant` | Border width, focus ring, disabled opacity, motion duration, layout widths, type scale | Nobody. Same for all brands |
| `derived` | Computed from other tokens (`--ds-destructive-hover`) | Nobody |
| `playlog-only` | Playlog product or brand concepts: the four media lines, line label colours, the minimum logo size, the offset shadow | Playlog only. Not in the contract |

The brand axes are the four we decided: **colour, font, radius, density**. `palette` is colour too, but it is private to one brand. Only `semantic-color` is shared.

`--color-*` names in `@theme inline` are Tailwind aliases of a `:root` variable. They follow the class of the variable they point to, and the check makes sure that variable is classified.

## Which file sets which class

| File | May set |
|---|---|
| `packages/tokens/theme.css` (shared) | `constant`, `derived`, and the Tailwind names in `@theme inline` |
| `packages/tokens/brands/<brand>/brand.css` | `palette`, `semantic-color`, `axis-*`, `playlog-only`. Never a `constant` or `derived` token |

A brand file has a light block and a dark block. Every `semantic-color` token must be in both. Palette tokens never change in dark.

A `derived` token is computed with `var()` from brand colours. CSS fixes the result where the token is declared, so it is declared on `:root`, on `[data-brand]` and on `.dark`, and is computed again at each of them.

## The brand contract

A brand must set every `semantic-color` token (in light and in `.dark`), every `axis-*` token, and its font faces. Nothing else. `pnpm check:brands` reads the classes to know what "every token" means. Details: [BRANDS.md](BRANDS.md).

## Rename rule (done)

Each shared token that had a `--pl-` prefix now uses `--ds-` (`--pl-x` became `--ds-x`). A `next` field in the JSON can still name a planned rename, and the check blocks name collisions.

- shadcn names (`--background`, `--primary`, `--border`, `--ring`, `--radius`) do not change.
- Tailwind class names (`bg-surface-brand`, `text-ink-heading`) do not change. They come from `--color-*`, and only the variable behind them is renamed.
- `palette` and `playlog-only` tokens keep `--pl-`. They stay with Playlog.
- The check fails if two tokens get the same new name, or if a new name already exists.

## What we found

1. **`tokens.css` was an old copy of `theme.css`. It is deleted.** It lacks `--font-heading`, `--radius-2xl` to `--radius-4xl` and the base rules. The library and Storybook only use `theme.css`. The same values now live in three places: `tokens.json`, `tokens.css` and `theme.css`. The three are edited by hand, so they can drift. Now `theme.css` and `tokens.json` remain. The brand file will become the one place for CSS values.
2. **Components do not use the palette.** No component uses `--pl-dark-blue` or the Tailwind names made from it (`bg-dark-blue`). The semantic tokens hold copies of the hex values, not `var(--pl-…)`. So the palette is documentation today. *Done:* the palette now lives only in the Playlog brand file, and it is no longer exposed to Tailwind.
3. **A brand could not change radius.** `--radius-sm` to `--radius-xl` in `@theme inline` were fixed pixel values, and `--radius` is not used by Tailwind. *Done:* they now point to `--ds-radius-sm`, `--ds-radius-md` and `--ds-radius-lg`, which the brand sets. `xl` and larger resolve to `lg`.
4. **Density was not wired.** *Done and measured:* a brand now sets `--ds-spacing`, and `--spacing` in `@theme inline` follows it. Components already used spacing utilities (`h-10`, `size-4`), so controls, padding, gaps and icons scale. The `--ds-control-height` and `--ds-icon-size` pixel tokens are used in only a few places, so a brand should set them to match. Type sizes do not scale, by design.
5. **Fonts were Playlog's.** *Done:* the `@font-face` rules and font names moved into the brand file. `--font-sans`, `--font-logo`, `--font-mono` and `--font-heading` now point to `--ds-font-*`, which the brand sets. The `/fonts/...` URLs are still absolute.
6. **`--pl-shadow-offset` has no dark value.** It is Playlog decoration, used only in a Foundations story, so it is `playlog-only`.
7. **The rename touches component files.** Most `--pl-` references in components are constants, such as `duration-(--ds-duration-fast)`, `border-(--ds-border-width)` and the focus ring. Renaming them is mechanical, but it changes many component files once. After that, adding a brand changes none. The roadmap "done when" line is clarified for this.

## Decisions made

- The constants were renamed too, in one mechanical change, at `0.x`.
- `tokens.css` was deleted.
- `playlog-only` tokens went into the Playlog brand file. They can move to `@stickearn/catalog` in Phase 3 if they are product concepts.
