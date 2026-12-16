# Consuming the library

How an app, or a micro-frontend remote, uses `@stickearn/ui` and `@stickearn/tokens`.

> **Distribution today.** `@stickearn/ui` and `@stickearn/tokens` version `0.1.1` are published on public npm (2026-12-15). Inside this monorepo, apps still use the source files (`workspace:*`). Outside it, install from npm as shown in [Using the packages](#using-the-packages-outside-the-monorepo). A fresh Vite + React app was tested with the npm packages on 2026-12-15. See also [Distribution](#distribution).

## Inside this monorepo

1. Add the dependency to the app's `package.json`:

   ```json
   {
     "dependencies": {
       "@stickearn/ui": "workspace:*",
       "react": "^19",
       "react-dom": "^19"
     }
   }
   ```

2. Add Tailwind v4 with the Vite plugin, and import the global stylesheet once, at the entry point:

   ```ts
   // src/main.tsx
   import "@stickearn/ui/globals.css"
   ```

   `globals.css` imports Tailwind, `tw-animate-css`, `shadcn/tailwind.css`, the shared theme `@stickearn/tokens/theme.css` and one brand, `@stickearn/tokens/brands/playlog/brand.css`. It also tells Tailwind where to scan for classes.

3. Fonts need no setup. The brand file lives next to its font files (`packages/tokens/brands/playlog/fonts/`) and uses relative URLs, so Vite copies them.

4. Make the app scan the library's classes. `globals.css` already contains `@source` lines for this repository. An app elsewhere adds its own `@source` for the path of `@stickearn/ui`.

5. Use components:

   ```tsx
   import { Button } from "@stickearn/ui/components/button"
   import { Icon } from "@stickearn/ui/icons/icon"

   export function Save() {
     return (
       <Button>
         <Icon name="check" data-icon="inline-start" />
         Save changes
       </Button>
     )
   }
   ```

6. Dark mode is the `.dark` class on `<html>`. `apps/web/src/components/theme-provider.tsx` is a small provider you can copy.

7. Overlays and toasts: mount one `<Toaster />` (from `@stickearn/ui/components/sonner`) near the root. Wrap the app in `TooltipProvider` if you use tooltips outside the Sidebar.

## In a Module Federation remote

- Share `react` and `react-dom` as **singletons** with the host. Do not share `@stickearn/ui` as a federated module at first: bundle it into each remote and version it. It is simpler, and the cost is some duplicated bytes.
- Import `@stickearn/ui/styles.css` in the remote's entry, **not** in the host. It is already scoped (see below), so it does not touch legacy pages. Put class `ds-root` on the remote's mount element.
- With the precompiled stylesheet, tokens are CSS variables on `.ds-root` and its overlays, not on `:root`. Two remotes that load the same version do not conflict.
- Mount with an explicit contract (`mount(el, props)` and `unmount(el)`), and pass host services (session, request layer, navigation) in `props`. Do not import them from the host.
- Fonts ship inside `@stickearn/ui/styles.css` (`dist/assets/`). Nothing to serve by hand.

## Using only the tokens

Any app, even one without React, can take the look from `@stickearn/tokens`:

```css
@import "@stickearn/tokens/theme.css";
@import "@stickearn/tokens/brands/playlog/brand.css";
```

`theme.css` is the shared part: names, constants, the type scale and the Tailwind `@theme inline` block (when the app uses Tailwind v4). The brand file holds the values: palette, light and `.dark` colours, font, radius and density. Playlog is the default brand. To use a brand on one part of a page, set `data-brand="playlog"` on that element. `tokens.json` has the same values as data.

## Distribution

**Decision:** the built packages are on **public npm** under `@stickearn` (see [DECISIONS.md](../01-plan/DECISIONS.md#5-public-npm-public-repository)). The source repository is public too.

Why public npm: consumers need no token and no registry setup, CI, laptops and agents install the same way, and it is free. The cost is that the compiled UI code is visible, so nothing secret may enter the packages.

### Using the packages outside the monorepo

Installing from npm was tested in a fresh Vite app with version `0.1.1` ([PHASE-2](../04-verify/PHASE-2.md)). Current version: `0.1.2`.

```bash
pnpm add @stickearn/ui @stickearn/tokens react react-dom
```

```tsx
// entry point, once
import "@stickearn/ui/styles.css"

// one import path per component (no barrel file)
import { Button } from "@stickearn/ui/components/button"
import { Icon } from "@stickearn/ui/icons/icon"
```

```html
<!-- the element that holds the React app -->
<div id="root" class="ds-root"></div>
```

- `styles.css` is precompiled and **scoped**: it applies inside `.ds-root` and inside our overlays (dialogs, menus, tooltips). It does not touch the rest of the page. It includes the Playlog brand and its fonts. You do not need Tailwind.
- Peer dependencies: `react` and `react-dom` 19.
- Dark mode: the `.dark` class on `<html>` or on a parent of `ds-root`.
- Types work with `moduleResolution: "bundler"` (or `node16`/`nodenext`). In a Vite app add `"types": ["vite/client", "node"]` so TypeScript accepts the CSS import, and install `@types/node` as a dev dependency. Vite's own type files use the Node `Buffer` type, so `tsc` fails with `Cannot find name 'Buffer'` without it. Tested with `@types/node` 26.
- Known limits (generic legacy class names, raw tags, one brand): [PHASE-2.md](../04-verify/PHASE-2.md#limits-known-not-fixed).

### Other options we looked at

| Option | Trade-off |
|---|---|
| Public npm (chosen) | Easiest for consumers. Code is visible |
| Private registry (Bitbucket Packages or npm Teams) | Private, but every consumer and CI needs a token and an `.npmrc` line. Bitbucket Packages needs a Standard plan billed monthly. npm Teams costs per user |
| Git dependency | No registry, but every consumer must compile TypeScript from `node_modules` |
| shadcn registry | Apps own their copy. Fixes do not flow back automatically |

Building the library, versions and releases: [RELEASING.md](../05-release/RELEASING.md) and [ROADMAP.md](../01-plan/ROADMAP.md#phase-2-shippable).
