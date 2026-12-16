# Phase 3: agent-ready

Goal: a PO or PM builds a screen with an AI agent, using only the approved components, and ships it without engineer help.

**Status (2026-12-16): in progress.** The agent rules and the starter project are built and merged. The catalog is not built. What is still open is a test by real POs with Claude and GPT.

## Why

POs and PMs build prototypes with AI agents. The agents need to know which components exist, which props and variants they take, and which rules apply. See [PROTOTYPING.md](../07-adopt/PROTOTYPING.md).

## Work

| # | Work | Status |
|---|---|---|
| 1 | **Agent rules file.** Short rules for agents: tokens only, `Icon` only, Base UI only, the variant names from Figma. [AGENT-RULES](../07-adopt/agents/AGENT-RULES.md) | Done |
| 2 | **Starter project.** A Vite project that builds to one self-contained HTML file with the real components inside. [starter](../07-adopt/agents/starter/README.md) | Done. Tested in the Claude artifact sandbox only |
| 3 | **Test option B in browser tools.** The CDN import-map version failed (see [DECISIONS](DECISIONS.md#7-how-pos-and-pms-prototype)), so the single-file starter replaced it | Claude sandbox: pass. ChatGPT and real POs: open |
| 4 | **Component catalog.** One machine-readable entry per in-scope component: props, variants, sizes, states, examples and rules. Generated from the source so it cannot drift | Not built. Wait for the test in row 3 |
| 5 | **Option C as fallback.** Look-alike recipes for tools that cannot use the starter | Not built. Only if a tool needs it |

## Done when

A PO ships one screen with an agent, using only the agent rules and the starter, with no engineer edits. The catalog is added if the test shows the rules are not enough.

## Decisions (2026-12-15)

- **Tools:** the tools the POs use, starting with Claude and GPT. Exact list to confirm with the POs. Each tool gets its own option B test.
- **Catalog format (proposed, not yet built):** generate one `catalog.json` from the component source (props from TypeScript types, variants from `cva`), and ship it inside `@stickearn/ui`. A separate `@stickearn/catalog` package waits until a second consumer needs it. Load it from jsDelivr (`cdn.jsdelivr.net/npm/@stickearn/ui@<version>/catalog.json`), so tools that can fetch a URL get a pinned version.
- **Owners:** the design-system owners and the PM own the rules and examples. Frontend owns the generator and keeps the catalog in sync with the code.
- **Scope and security:** the catalog covers frontend tools and components only. The packages are public, so the catalog holds no internal hosts, data or business logic.

## Not in Phase 3

- Figma sync. The design team still works in Figma, and this repo does not read from or write to it.
- New components. Phase 3 documents the existing in-scope set.
