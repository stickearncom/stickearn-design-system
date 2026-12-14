# Prototyping with the design system

How POs, PMs and designers build clickable prototypes with an AI agent and still get the real Stickearn look.

> **Status: planned (Phase 3).** The catalog, the starter template and the CDN bundle do not exist yet. This page explains the plan and the test that decides it. What works today is at the bottom.

## The problem

An agent that builds a prototype does not know our components. Left alone, it invents its own buttons and colours. We want it to use the real components, or at least the real look.

Many browser tools run the page in a **sandbox**. A sandbox can only load files from a short list of hosts, and it often cannot install packages. So there is no single answer. There are three options.

## The three options

| | How it works | Result | Works in |
|---|---|---|---|
| **A. Catalog and template** | The agent reads a catalog of components and builds an app from a starter template. It installs `@stickearn/ui` from npm | Real components | Tools that can run commands and reach npm, such as Claude Code |
| **B. CDN bundle** | We publish a small browser-ready bundle and the brand CSS on public npm. The page loads it from a CDN such as jsDelivr | Real components | Browser tools whose sandbox allows that CDN. **Must be tested** |
| **C. Look-alike recipes** | A skill with the brand CSS variables and HTML patterns (button, card, table, form). All inline | Same look, not the real components | Everywhere. It can drift from the real components over time |

**Which tool uses which**

| Tool | Option |
|---|---|
| Claude Code | A |
| Claude in the browser, ChatGPT in the browser | B if the test passes, otherwise C |

A prototype made with C must be rebuilt on real components before it becomes production work.

## The test for option B (one day)

Goal: find out, for each tool, if a generated page can load the package from a CDN.

1. Publish a tiny test package under the `@stickearn` scope (a test tag, not a normal release): one Button, the Playlog brand CSS and a browser-ready file.
2. In each tool, ask: *"Build a page that loads `https://cdn.jsdelivr.net/npm/@stickearn/<test-package>@<version>/dist/<file>.js` and shows the Button."*
3. Also check that the page can load React from a CDN. If React is blocked, bundle it into the file and compare the size.
4. Record the result.

| Result | Meaning |
|---|---|
| The styled Button shows | B works for that tool |
| Blank page, blocked request or console error | B does not work there. Use C |

Test each tool on its own. Claude and ChatGPT may differ, and a tool can change its sandbox rules later. Repeat the test when a PO reports a problem.

## What the catalog will contain (Phase 3)

`@stickearn/catalog` has one machine-readable entry per component:

- name, import path and a one-line purpose
- props, variants and sizes (names match Figma)
- two or three tested examples
- rules: "use `Dialog` for X, `Sheet` for Y", "never wrap a Button in a link", token names to use
- the list of brands and how to switch

The same data feeds the agent rules file and the starter template.

## Rules every agent must follow

These are also in [CLAUDE.md](../CLAUDE.md).

- Use the library components. Do not write a new button or input.
- Colours, radius, spacing and font sizes come from tokens (`bg-primary`, `rounded-md`), never raw values.
- Icons come from the `Icon` component only.
- Do not invent brand values. If something is missing, say so.
- Prototype data must be fake. Never paste customer data or secrets into a prototype.

## What works today

- **Look at the components:** open Storybook (`pnpm storybook`, or the hosted copy after Phase 2). Every component shows its variants, sizes and states.
- **Prototype with Claude Code inside this repository:** open the repository in Claude Code. [CLAUDE.md](../CLAUDE.md) already tells it the stack and the rules. Ask it to compose a screen in `apps/web` using the existing components. This is option A in its simplest form.
- **Browser tools:** nothing official yet. Do not copy styles by hand and call it the design system. Wait for option B or C, or ask the frontend team.
