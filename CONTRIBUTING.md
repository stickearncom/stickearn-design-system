# Contributing

Thanks for helping with the Stickearn design system (Playlog is the first brand). This file is the working agreement. The deeper reference is in `docs/02-design/brand/BRAND.md`, `docs/02-design/brand/COMPONENT-SPECS.md` and `docs/02-design/ARCHITECTURE.md`.

## Principles

1. **Tokens first.** The brand look lives in CSS variables, not in component code. Never hardcode colours, radius, spacing, font sizes or shadows.
2. **We own the components.** They are copied shadcn source. Edit them directly, but keep the public API (prop and variant names) stable.
3. **Small, reviewable changes.** Work in batches of three or four components and stop for review.
4. **Code is the source of truth for tokens and names** until the team agrees to hand off to Figma.
5. **Do not invent brand values.** If a value is missing from `docs/02-design/brand/`, ask.

## Set up

```bash
corepack enable          # uses the pnpm version in package.json
pnpm install
pnpm storybook           # http://localhost:6006
```

Requirements: Node 20.19 or newer (CI uses 22) and pnpm 11.

## Daily workflow

1. Branch from an up to date `main`: `git switch main && git pull && git switch -c my-change`.
2. Make the change and look at it in Storybook, in light and dark, with the keyboard.
3. Run the three checks from the repository root:

   ```bash
   pnpm lint
   pnpm typecheck
   pnpm build
   ```

   `pnpm lint` also fails on a hardcoded colour or fixed size in a component. Use a token. A raw value needs an entry in `scripts/check-hardcoded-values.mjs` with a written reason.

4. If you changed `@stickearn/ui` or `@stickearn/tokens`, add a changeset: `pnpm changeset`. Pick the bump with the table in `docs/05-release/RELEASING.md`.
5. Push the branch and open a pull request. The template lists what to check. CI runs the same three checks. `main` is protected: a reviewer must approve (a code owner for tokens and public API).

## Add a component

1. Run the shadcn CLI **from the repository root**, one component at a time. Components are written into `packages/ui/src/components`:

   ```bash
   pnpm dlx shadcn@latest add <name> -c apps/web
   ```

2. Check `git status` and `git diff`. Never pass `--overwrite`; answer no to overwrite questions.
3. Restyle with tokens only. Check the radius against the spec (2px badges and checkboxes, 4px controls and menus, 8px cards and dialogs).
4. Replace icon imports with `Icon`. If the CLI added `@remixicon/react`, remove it. ESLint fails on it anyway.
5. Keep Base UI behaviour. Change styling and composition, not accessibility behaviour.
6. Variants use `cva`. Variant and size names match the Figma component property names exactly.
7. Every component supports: keyboard navigation, a visible focus ring (2px solid `--ring`, 2px offset), a disabled state (40% opacity) and dark mode.
8. Mark brand-specific changes with a short `// Playlog:` comment so they can be re-applied after a shadcn update.
9. Add the spec to `docs/02-design/brand/COMPONENT-SPECS.md`.
10. Add a story (see `docs/03-develop/STORYBOOK.md`).

## Change or add a token

1. Add or change it in `packages/tokens/tokens.json` and in `brands/playlog/brand.css` (a brand value) or `theme.css` (a constant). Expose it in `@theme inline` in `theme.css`.
2. Give a new token a class in `packages/tokens/token-classification.json` ([why and which](docs/02-design/TOKEN-CLASSIFICATION.md)). Run `pnpm check:type-tokens` if it is a type token.
3. A brand value must also be set in every brand. `pnpm check:brands` fails if a brand lacks it ([docs/02-design/BRANDS.md](docs/02-design/BRANDS.md)).
4. Note it in `docs/02-design/brand/BRAND.md`.
5. Check the Foundations pages in Storybook. They read the tokens, so the change shows up there.

## Pull request checklist

- [ ] `pnpm lint`, `pnpm typecheck` and `pnpm build` pass
- [ ] Tokens only. No hardcoded colours, radius, spacing, font sizes or shadows
- [ ] Icons come from `Icon` only
- [ ] Base UI only (no Radix or React Aria)
- [ ] Public API unchanged, or the change is called out in the PR, Figma and docs
- [ ] A story covers every variant and state, checked in light and dark, with the keyboard
- [ ] `docs/02-design/brand/*` updated if a token, spec or component changed
- [ ] A changeset is added if a published package changed (`pnpm changeset`)
- [ ] No secrets, API URLs, internal names or real customer data (the built packages will be public)

## Do not

- Hardcode brand values in components.
- Rename variants or props without updating Figma and the docs.
- Mix Radix or React Aria into this library.
- Rename shadcn token variables.
- Use a font other than Reddit Sans (Reddit Mono for code, Funnel Display inside logos).
- Run large changes across many components in one pass. Ask first.
- Put secrets, API URLs, internal host names or business logic in this repository.
- Add something that only makes sense for one brand to a shared component. Brand differences belong in the brand layer (see `docs/02-design/ARCHITECTURE.md`).
