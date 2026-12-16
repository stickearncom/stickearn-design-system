# Prototyping with the design system

How POs, PMs and designers build clickable prototypes with an AI agent and still get the real Stickearn look.

**Status (2026-12-16).** Option A works. Option B works as a built single HTML file, tested in the Claude artifact sandbox only. Testing with ChatGPT and with real POs is open. The component catalog is planned, not built. Plan and status: [PHASE-3](../01-plan/PHASE-3.md).

## The problem

An agent that builds a prototype does not know our components. Left alone, it invents its own buttons and colours. We want it to use the real components, or at least the real look.

Many browser tools run the page in a **sandbox**. A sandbox can only load files from a short list of hosts, and it often cannot install packages. So there is no single answer. There are three options.

```mermaid
flowchart TD
    PO(["PO or PM wants a prototype"]):::people --> T{"Which tool?"}:::gate
    T -- "Claude Code" --> A["A. Work in the repository<br/>or install @stickearn/ui from npm"]:::code
    T -- "Claude or ChatGPT in the browser" --> B["B. Agent rules plus the built starter file<br/>real components, one HTML file"]:::release
    T -- "A tool that cannot use the starter" --> C["C. Look-alike recipes<br/>same look, not the real components"]:::check
    A --> OUT["Prototype with the real look"]:::docs
    B --> OUT
    C --> OUT
    OUT --> CHK["Rebuild on real components<br/>before it becomes production work"]:::approve

    classDef people fill:#ede9fe,stroke:#6d28d9,color:#1e1b4b
    classDef gate fill:#f1f5f9,stroke:#334155,color:#0f172a
    classDef code fill:#fef3c7,stroke:#b45309,color:#1c1917
    classDef release fill:#dcfce7,stroke:#15803d,color:#052e16
    classDef check fill:#e2e8f0,stroke:#475569,color:#0f172a
    classDef docs fill:#ccfbf1,stroke:#0f766e,color:#042f2e
    classDef approve fill:#fee2e2,stroke:#b91c1c,color:#450a0a
```

## The three options

| | How it works | Result | Works in | Status |
|---|---|---|---|---|
| **A. Repository or npm** | The agent works inside this repository, or builds an app that installs `@stickearn/ui` from npm | Real components | Tools that can run commands and reach npm, such as Claude Code | Works |
| **B. Built single file** | The [starter](agents/starter/README.md) is a Vite project that builds to one self-contained HTML file. The agent follows [AGENT-RULES](agents/AGENT-RULES.md) and changes only the `App` component | Real components | Browser tools that can run a build or accept a built file | Tested in the Claude artifact sandbox. ChatGPT and POs not yet |
| **C. Look-alike recipes** | A skill with the brand CSS variables and HTML patterns (button, card, table, form), all inline | Same look, not the real components | Everywhere. It can drift from the real components over time | Not built. Only if a tool needs it |

## Why option B is a built file and not a CDN import

The first plan was to load the packages from a CDN with an import map. We tested it on 2026-12-16 and it failed in the Claude artifact sandbox.

- jsDelivr serves `@stickearn/ui` with its own copy of React 19.3.x inside it.
- `@base-ui/react` and `react-dom` ask for React from other URLs, so two React versions ran together.
- Hooks then failed with `Cannot read properties of null (reading 'useContext')`.
- Pinning versions with `?deps=` did not fix it.

So the starter builds everything into one file with pinned versions (`@stickearn/ui` 0.1.2, React 19.3.1). The page no longer loads anything from a CDN. The cost: the starter must be rebuilt when `@stickearn/ui` changes.

Test each tool on its own. Claude and ChatGPT may differ, and a tool can change its sandbox rules later. Repeat the test when a PO reports a problem.

## What the catalog will contain (planned)

`catalog.json` has one machine-readable entry per component. It is built only if the test shows the agent rules are not enough. See [PHASE-3](../01-plan/PHASE-3.md).

- name, import path and a one-line purpose
- props, variants and sizes (names match Figma)
- two or three tested examples
- rules: "use `Dialog` for X, `Sheet` for Y", "never wrap a Button in a link", token names to use
- the list of brands and how to switch

## Rules every agent must follow

The full list is in [AGENT-RULES](agents/AGENT-RULES.md). These are also in [CLAUDE.md](../../CLAUDE.md).

- Use the library components. Do not write a new button or input.
- Colours, radius, spacing and font sizes come from tokens (`bg-primary`, `rounded-md`), never raw values.
- Icons come from the `Icon` component only.
- Do not invent brand values. If something is missing, say so.
- Prototype data must be fake. Never paste customer data or secrets into a prototype.

## What works today

- **Look at the components:** open [Storybook](https://stickearn-storybook.pages.dev), or run `pnpm storybook`. Every component shows its variants, sizes and states.
- **Prototype with Claude Code inside this repository:** open the repository in Claude Code. [CLAUDE.md](../../CLAUDE.md) already tells it the stack and the rules. Ask it to compose a screen in `apps/web` using the existing components (option A).
- **Prototype in a browser tool:** give the tool the text of [AGENT-RULES](agents/AGENT-RULES.md) as its instructions and the [starter](agents/starter/README.md) as the base page. Do not copy styles by hand and call it the design system.
