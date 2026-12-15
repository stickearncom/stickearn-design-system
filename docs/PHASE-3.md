# Phase 3: agent-ready

Goal: a PO or PM builds a screen with an AI agent, using only the approved components, and ships it without engineer help.

**Status: draft.** This plan needs team input. The open questions below decide the scope.

## Why

POs and PMs build prototypes with AI agents. The agents need to know which components exist, which props and variants they take, and which rules apply. See [PROTOTYPING.md](PROTOTYPING.md).

## Work

1. **Component catalog (`@stickearn/catalog`).** One machine-readable entry per in-scope component: props, variants, sizes, states, examples and rules. Generated from the source, not written by hand, so it cannot drift from the code.
2. **Agent rules file and starter template.** Short rules for agents: tokens only, `Icon` only, Base UI only, the variant names from Figma. Plus a starter app that already loads the library.
3. **One-day test of option B.** Load the package from a CDN inside a browser artifact, in Claude and in ChatGPT. Record what works and what fails.
4. **Option C as fallback.** Look-alike recipes for tools that fail option B.

## Done when

A PO ships one screen with an agent, using only the catalog and the starter template, with no engineer edits.

## Decisions (2026-12-15)

- **Tools:** the tools the POs use, starting with Claude and GPT. Exact list to confirm with the POs. Each tool gets its own option B test.
- **Catalog format (proposed, not yet built):** generate one `catalog.json` from the component source (props from TypeScript types, variants from `cva`), and ship it inside `@stickearn/ui`. A separate `@stickearn/catalog` package waits until a second consumer needs it. Load it from jsDelivr (`cdn.jsdelivr.net/npm/@stickearn/ui@<version>/catalog.json`), so tools that can fetch a URL get a pinned version.
- **Owners:** the design-system owners and the PM own the rules and examples. Frontend owns the generator and keeps the catalog in sync with the code.
- **Scope and security:** the catalog covers frontend tools and components only. The packages are public, so the catalog holds no internal hosts, data or business logic.

## Not in Phase 3

- Figma sync. The design team still works in Figma, and this repo does not read from or write to it.
- New components. Phase 3 documents the existing in-scope set.
