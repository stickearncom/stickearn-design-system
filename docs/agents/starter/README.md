# Prototype starter

One self-contained HTML page with the Playlog design system built in.

```sh
pnpm install   # or npm install
pnpm build     # writes dist/index.html
```

Open `dist/index.html` in a browser, or publish it. Agents change only `App` in `src/main.tsx`. Rules: [../AGENT-RULES.md](../AGENT-RULES.md).

Versions are pinned: `@stickearn/ui` 0.1.2 and React 19.3.1 must match. The published `@stickearn/ui` bundles React 19.3.x internally, so a different React version causes a duplicate-React error.
