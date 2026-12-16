## What and why

<!-- What does this change, and why? Link the issue or the design if there is one. -->

## Changes

-

## Checks

- [ ] `pnpm lint`, `pnpm typecheck` and `pnpm build` pass locally (CI runs the same three)
- [ ] Tokens only: no hardcoded colors, radius, spacing, font sizes or shadows
- [ ] Icons come from `Icon` only (no Remix, lucide or other icon library)
- [ ] Base UI only (no Radix or React Aria)
- [ ] Public API unchanged (prop and variant names), or the change is called out below and in Figma and the docs
- [ ] A Storybook story covers every variant and state, checked in light and dark, including keyboard focus and the disabled state
- [ ] `docs/02-design/brand/*` updated if a token, spec or component changed
- [ ] A changeset is added if `@stickearn/ui` or `@stickearn/tokens` changed (`pnpm changeset`)
- [ ] No secrets, API URLs, internal names or real customer data (the built packages will be public)

## Screenshots

<!-- Light and dark, for visual changes. -->
