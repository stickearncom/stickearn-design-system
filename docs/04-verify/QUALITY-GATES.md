# Quality gates

The automatic checks that protect `main` and every published version, and what they do not cover.

## Where the checks run

CI (`.github/workflows/ci.yml`) runs on every pull request and on every push to `main`. It has no secrets and no deploy step. The release workflow runs `pnpm lint` and `pnpm typecheck` again before it publishes ([RELEASING](../05-release/RELEASING.md)).

```mermaid
flowchart LR
    PR["Pull request<br/>or push to main"]:::people --> I["Install<br/>--frozen-lockfile"]:::check
    I --> L["pnpm lint"]:::check --> T["pnpm typecheck"]:::check --> B["pnpm build"]:::check --> K["pnpm check:package"]:::check --> U["Upload Storybook<br/>as an artifact"]:::docs
    K --> G{"All green?"}:::gate
    G -- yes --> M["Reviewer can merge"]:::release
    G -- no --> X["Fix and push again"]:::people

    classDef people fill:#ede9fe,stroke:#6d28d9,color:#1e1b4b
    classDef check fill:#e2e8f0,stroke:#475569,color:#0f172a
    classDef docs fill:#ccfbf1,stroke:#0f766e,color:#042f2e
    classDef gate fill:#fee2e2,stroke:#b91c1c,color:#450a0a
    classDef release fill:#dcfce7,stroke:#15803d,color:#052e16
```

The static Storybook is uploaded as the `storybook-static` artifact, so a reviewer can open it from the run.

## What `pnpm lint` runs

`pnpm lint` is a chain. It stops at the first check that fails.

```mermaid
flowchart TD
    L["pnpm lint"]:::check --> A["1. check:type-tokens"]:::design
    A --> B["2. check:hardcoded"]:::code
    B --> C["3. check:classification"]:::design
    C --> D["4. check:brands"]:::design
    D --> E["5. check:portals"]:::code
    E --> F["6. check:docs"]:::docs
    F --> G["7. ESLint in every package<br/>(turbo lint)"]:::code

    classDef check fill:#e2e8f0,stroke:#475569,color:#0f172a
    classDef design fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
    classDef code fill:#fef3c7,stroke:#b45309,color:#1c1917
    classDef docs fill:#ccfbf1,stroke:#0f766e,color:#042f2e
```

Blue checks guard tokens and brands. Amber checks guard code. The teal check guards the docs.

## The checks

| Check | Command | What it enforces |
|---|---|---|
| Type tokens | `pnpm check:type-tokens` | Every type token in `tokens.json` has size, line height, weight and, if set, letter spacing in the stylesheet, and the other way round |
| Hardcoded values | `pnpm check:hardcoded` | No hex colours, colour functions, arbitrary colour classes or fixed arbitrary sizes (`w-[24px]`) in `packages/ui`, `apps/web` and the non-Foundations stories. Exceptions are listed with a reason in `scripts/check-hardcoded-values.mjs`. It does not see inline style numbers |
| Token classes | `pnpm check:classification` | Every token has a class in `token-classification.json` and is set in the right file (constants in `theme.css`, brand values in a brand file). Every semantic colour also exists in the brand's dark block. Planned new names do not collide |
| Brands | `pnpm check:brands` | Every brand sets every required token, uses the right selectors, and passes WCAG AA contrast (4.5:1 text, 3:1 control borders and focus rings) in light and dark. `--list` shows every pair |
| Portals | `pnpm check:portals` | Every `Portal` in `packages/ui` sets `data-slot="<name>-portal"`. The published CSS is scoped to that attribute, so a portal without it would be unstyled |
| Docs | `pnpm check:docs` | Every relative link in the Markdown files resolves, every `#anchor` has a heading, and every `docs/...` path in a code span exists |
| ESLint | part of `pnpm lint` | Hooks, TypeScript, Storybook rules, and no icon libraries (`@remixicon/react` and `remixicon` are blocked) |
| Types | `pnpm typecheck` | `tsc --noEmit` in every package, including all stories |
| Build | `pnpm build` | Builds the playground and the static Storybook |
| Packages | `pnpm check:package` | Run after `pnpm build`. Packs both packages and checks the file list and the exports. Fails if the test brand is packed. Searches every text file for tokens, e-mail addresses, internal host names and unlisted URLs |

Brand and token checks: [BRANDS](../02-design/BRANDS.md) and [TOKEN-CLASSIFICATION](../02-design/TOKEN-CLASSIFICATION.md).

## What the checks do not cover

- **Sample data.** `check:package` cannot know whether the sample data in a story is fake. A reviewer checks that.
- **Inline style numbers.** `check:hardcoded` does not read them.
- **Charts, transparency and `color-mix`.** `check:brands` does not check contrast for them. It prints "not checked" for a value that is not a plain colour.
- **Behaviour and looks.** There are no automated interaction tests or visual regression tests yet. The Storybook accessibility panel runs axe, but it is set to warn (`test: "todo"`), so it does not fail the build. Both are planned for Phase 4 ([ROADMAP](../01-plan/ROADMAP.md#phase-4-first-consumer)).
- **Real consumers.** A real Module Federation host, Next.js and React 18 were never tested ([PHASE-2](PHASE-2.md#limits-known-not-fixed)).

## Tested by hand

[PHASE-2](PHASE-2.md) records the tests done by hand before the first release: installing the packed packages in a fresh app, and a leak test against a Vue 3 and ant-design-vue page.

## Protected `main`

A branch ruleset protects `main`: changes go through a pull request and the CI check must pass. Setup: [REPOSITORY-SETUP](../06-operate/REPOSITORY-SETUP.md).
