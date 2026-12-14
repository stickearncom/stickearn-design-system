import { addons } from "storybook/manager-api"
import { create } from "storybook/theming"

// Manager theme uses the Playlog brand colours (the current brand): Dark Blue as the accent, Reddit Sans as the UI font.
const playlogTheme = create({
  base: "light",
  brandTitle: "Stickearn UI",
  brandTarget: "_self",
  colorPrimary: "#004d9f",
  colorSecondary: "#004d9f",
  appBg: "#faf9f6",
  appContentBg: "#ffffff",
  appBorderColor: "#e5e3dd",
  textColor: "#282828",
  barTextColor: "#606060",
  barSelectedColor: "#004d9f",
  fontBase: '"Reddit Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  fontCode: '"Reddit Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace',
})

addons.setConfig({ theme: playlogTheme })
