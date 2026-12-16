# Development workflow

How a change goes from an idea to a merged pull request. This page is the map. The steps themselves are in [CONTRIBUTING](../../CONTRIBUTING.md), so they live in one place.

## From idea to merge

```mermaid
flowchart TD
    S(["Change needed"]):::people --> Q{"What kind of change?"}:::gate
    Q -- "New component" --> C1["Add it with the shadcn CLI<br/>one at a time, never --overwrite"]:::code
    Q -- "Token or brand value" --> T1["Edit tokens.json and the brand file<br/>or theme.css for a constant"]:::design
    Q -- "Fix or small change" --> E1["Edit the component or story"]:::code

    C1 --> C2["Restyle with tokens only<br/>swap icons for Icon, keep Base UI"]:::code
    T1 --> T2["Give a new token a class<br/>in token-classification.json"]:::design
    C2 --> ST["Add or update the story<br/>every variant and state, light and dark"]:::docs
    T2 --> ST
    E1 --> ST

    ST --> SP["Update the docs the change touches<br/>BRAND, COMPONENT-SPECS"]:::docs
    SP --> CH{"Changed a published package?<br/>ui or tokens"}:::gate
    CH -- yes --> CS["pnpm changeset"]:::release
    CH -- no --> PR
    CS --> PR["Open a pull request"]:::people
    PR --> CI["CI runs the quality gates"]:::check
    CI --> RV["Review<br/>a code owner for tokens and public API"]:::approve
    RV --> MG(["Merge to main"]):::release

    classDef people fill:#ede9fe,stroke:#6d28d9,color:#1e1b4b
    classDef design fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
    classDef code fill:#fef3c7,stroke:#b45309,color:#1c1917
    classDef check fill:#e2e8f0,stroke:#475569,color:#0f172a
    classDef release fill:#dcfce7,stroke:#15803d,color:#052e16
    classDef approve fill:#fee2e2,stroke:#b91c1c,color:#450a0a
    classDef gate fill:#f1f5f9,stroke:#334155,color:#0f172a
    classDef docs fill:#ccfbf1,stroke:#0f766e,color:#042f2e
```

A merge to `main` is not a release. A change to a published package waits for the version pull request ([RELEASING](../05-release/RELEASING.md)).

## Which page covers which step

| Step | Page |
|---|---|
| Set up, daily commands, pull request checklist | [CONTRIBUTING](../../CONTRIBUTING.md) |
| Add a component | [CONTRIBUTING](../../CONTRIBUTING.md#add-a-component) |
| Change or add a token | [CONTRIBUTING](../../CONTRIBUTING.md#change-or-add-a-token), [TOKEN-CLASSIFICATION](../02-design/TOKEN-CLASSIFICATION.md) |
| Radius, colour and state for each component | [COMPONENT-SPECS](../02-design/brand/COMPONENT-SPECS.md) |
| Token names, the shadcn mapping and brand rules | [BRAND](../02-design/brand/BRAND.md) |
| Write a story | [STORYBOOK](STORYBOOK.md#writing-a-story) |
| What CI checks and why a check failed | [QUALITY-GATES](../04-verify/QUALITY-GATES.md) |
| Choose the version bump | [RELEASING](../05-release/RELEASING.md#choosing-the-bump) |

## Rules that fail the build

These are enforced, not advice. [QUALITY-GATES](../04-verify/QUALITY-GATES.md) lists every check.

- No hex colour, colour function, arbitrary colour class or fixed arbitrary size (`w-[24px]`) in a component. Use a token.
- No `@remixicon/react` or `remixicon` import. Icons come from `Icon`.
- Every token has a class and every brand sets every required token.
- Every `Portal` in `packages/ui` carries a `data-slot="<name>-portal"` attribute.

Nothing in CI checks these. A reviewer checks them in Storybook and in the pull request: Base UI only (no Radix, no React Aria), the right radius and spacing tokens, keyboard support, the focus ring and the disabled state.
