# Documentation

The docs follow the life of a change, from the decision to build it to the product that uses it. Each numbered folder answers one question. Read them in order, or jump to the stage you need.

```mermaid
flowchart LR
    P["01 Plan<br/>What and why"]:::plan --> D["02 Design<br/>How it is built"]:::design --> V["03 Develop<br/>How to change it"]:::dev --> T["04 Verify<br/>How we know it works"]:::verify --> R["05 Release<br/>How it ships"]:::release --> O["06 Operate<br/>How it runs"]:::operate --> A["07 Adopt<br/>How teams use it"]:::adopt
    A -. "feedback and new needs" .-> P

    classDef plan fill:#ede9fe,stroke:#6d28d9,color:#1e1b4b
    classDef design fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
    classDef dev fill:#fef3c7,stroke:#b45309,color:#1c1917
    classDef verify fill:#e2e8f0,stroke:#475569,color:#0f172a
    classDef release fill:#dcfce7,stroke:#15803d,color:#052e16
    classDef operate fill:#fee2e2,stroke:#b91c1c,color:#450a0a
    classDef adopt fill:#ccfbf1,stroke:#0f766e,color:#042f2e
```

## The stages

| Stage | Question it answers | Documents |
|---|---|---|
| [01-plan](01-plan/) | What are we building, in what order, and why this way? | [ROADMAP](01-plan/ROADMAP.md), [DECISIONS](01-plan/DECISIONS.md), [PHASE-3](01-plan/PHASE-3.md) |
| [02-design](02-design/) | How is the system put together, and what are the brand rules? | [ARCHITECTURE](02-design/ARCHITECTURE.md), [BRANDS](02-design/BRANDS.md), [TOKEN-CLASSIFICATION](02-design/TOKEN-CLASSIFICATION.md), [brand/BRAND](02-design/brand/BRAND.md), [brand/COMPONENT-SPECS](02-design/brand/COMPONENT-SPECS.md) |
| [03-develop](03-develop/) | How do I add or change a component, a token or a story? | [WORKFLOW](03-develop/WORKFLOW.md), [STORYBOOK](03-develop/STORYBOOK.md), and [CONTRIBUTING](../CONTRIBUTING.md) in the repository root |
| [04-verify](04-verify/) | Which automatic checks protect `main`, and what has been tested by hand? | [QUALITY-GATES](04-verify/QUALITY-GATES.md), [PHASE-2](04-verify/PHASE-2.md) |
| [05-release](05-release/) | How does a merged change become a published version? | [RELEASING](05-release/RELEASING.md) |
| [06-operate](06-operate/) | How are the repository, npm and Storybook hosting set up? | [REPOSITORY-SETUP](06-operate/REPOSITORY-SETUP.md) |
| [07-adopt](07-adopt/) | How does an app, a designer, a PO or an agent use the system? | [CONSUMING](07-adopt/CONSUMING.md), [PROTOTYPING](07-adopt/PROTOTYPING.md), [agents/](07-adopt/agents/) |

## Where to start

| You are | Read |
|---|---|
| An engineer building an app or a microfrontend | [CONSUMING](07-adopt/CONSUMING.md) |
| An engineer changing the library | [CONTRIBUTING](../CONTRIBUTING.md), then [WORKFLOW](03-develop/WORKFLOW.md) |
| A designer | [brand/BRAND](02-design/brand/BRAND.md) and [brand/COMPONENT-SPECS](02-design/brand/COMPONENT-SPECS.md) |
| A PO or PM prototyping with an agent | [PROTOTYPING](07-adopt/PROTOTYPING.md) |
| An AI agent | [agents/AGENT-RULES](07-adopt/agents/AGENT-RULES.md) and the [starter](07-adopt/agents/starter/README.md) |
| A maintainer releasing a version | [RELEASING](05-release/RELEASING.md) |
| New to the repository | [ARCHITECTURE](02-design/ARCHITECTURE.md), then [ROADMAP](01-plan/ROADMAP.md) |

## Diagram colours

Every diagram in these docs uses the same colours for the same kind of item.

| Colour | Meaning |
|---|---|
| Blue | Design: brand values, tokens, the design reference |
| Amber | Code: components and applications |
| Grey | Automatic checks and tooling |
| Green | Release and publishing |
| Red | A gate where a person approves or a check decides. In the stage flow at the top, red is the Operate stage |
| Teal | Documentation and the places people read it |
| Purple | People, plans and decisions |

## Writing and changing docs

- Put a page in the stage that matches the question it answers. If it answers two, split it.
- Say each fact in one place and link to it from the others. Token rules live in [BRAND](02-design/brand/BRAND.md), the checks live in [QUALITY-GATES](04-verify/QUALITY-GATES.md), the release flow lives in [RELEASING](05-release/RELEASING.md).
- State what is true now. Put a date next to anything that was measured or done on a day.
- Use relative links. `pnpm check:docs` fails on a broken link, a missing heading anchor, or a `docs/...` path in a code span that does not exist. It runs inside `pnpm lint`, so CI catches it.
- Mermaid diagrams render on GitHub. Reuse the classes from the diagram at the top of this page.
- A pull request that changes a token, a component or a release step updates the matching page in the same change.
- Several pages are also shown in Storybook under *Guides*, which reads these Markdown files.
