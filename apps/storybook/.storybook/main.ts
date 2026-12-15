import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import type { StorybookConfig } from "@storybook/react-vite"
import { mergeConfig } from "vite"

const fromHere = (path: string) => fileURLToPath(new URL(path, import.meta.url))

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: "@storybook/react-vite",
  core: { disableTelemetry: true },
  // robots.txt and _headers (X-Robots-Tag) go to the site root for Cloudflare Pages.
  staticDirs: ["../public"],
  typescript: {
    reactDocgen: "react-docgen-typescript",
  },
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      plugins: [tailwindcss()],
      resolve: {
        alias: [
          // The playground examples are the single source for the long, composed examples.
          { find: "@playground", replacement: fromHere("../../web/src") },
          // apps/web files import their siblings as "@/...".
          { find: /^@\//, replacement: fromHere("../../web/src") + "/" },
        ],
      },
      build: {
        // Base UI ships "use client" directives; they mean nothing in a Vite bundle.
        rollupOptions: {
          onwarn(warning, defaultHandler) {
            if (warning.code === "MODULE_LEVEL_DIRECTIVE") return
            defaultHandler(warning)
          },
        },
      },
    }),
}

export default config
