import * as React from "react"
import { createRoot } from "react-dom/client"
import type { Decorator, Preview } from "@storybook/react-vite"

import "@stickearn/ui/globals.css"
// The test brand exists only here and in the brand check. It is not part of the library stylesheet.
import "@stickearn/tokens/brands/test/brand.css"
import { Toaster } from "@stickearn/ui/components/sonner"
import { TooltipProvider } from "@stickearn/ui/components/tooltip"

type ThemeName = "light" | "dark"
type BrandName = "playlog" | "test"

// One Toaster for the whole preview iframe. Sonner renders every toast in every Toaster,
// so mounting one per story would show each toast several times on a docs page.
if (typeof document !== "undefined" && !document.getElementById("pl-toaster-root")) {
  const mount = document.createElement("div")
  mount.id = "pl-toaster-root"
  document.body.appendChild(mount)
  createRoot(mount).render(<Toaster />)
}

/** Applies the toolbar theme to <html>. The library follows the `.dark` class, like the apps do. */
function ThemeFrame({
  theme,
  brand,
  fullscreen,
  children,
}: {
  theme: ThemeName
  brand: BrandName
  fullscreen: boolean
  children: React.ReactNode
}) {
  React.useEffect(() => {
    const root = document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)
  }, [theme])

  // The brand is a data-brand attribute on <html>. Playlog is also the default without it.
  React.useEffect(() => {
    document.documentElement.dataset.brand = brand
  }, [brand])

  return (
    <TooltipProvider>
      <div
        className={
          fullscreen
            ? "bg-background text-foreground"
            : "bg-background p-6 text-foreground"
        }
      >
        {children}
      </div>
    </TooltipProvider>
  )
}

const withTheme: Decorator = (Story, context) => (
  <ThemeFrame
    theme={(context.globals.theme as ThemeName | undefined) ?? "light"}
    brand={(context.globals.brand as BrandName | undefined) ?? "playlog"}
    fullscreen={context.parameters.layout === "fullscreen"}
  >
    <Story />
  </ThemeFrame>
)

const preview: Preview = {
  tags: ["autodocs"],
  decorators: [withTheme],
  initialGlobals: { theme: "light", brand: "playlog" },
  globalTypes: {
    brand: {
      description: "Brand (sets data-brand on <html>). Test is a demo brand with another colour, font, radius and density.",
      toolbar: {
        title: "Brand",
        icon: "paintbrush",
        dynamicTitle: true,
        items: [
          { value: "playlog", title: "Playlog" },
          { value: "test", title: "Test (demo)" },
        ],
      },
    },
    theme: {
      description: "Playlog theme (toggles the .dark class on <html>)",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        dynamicTitle: true,
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
      },
    },
  },
  parameters: {
    layout: "padded",
    // The theme toolbar replaces the backgrounds addon: backgrounds come from the tokens.
    backgrounds: { disabled: true },
    controls: {
      expanded: true,
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    a11y: { test: "todo" },
    options: {
      storySort: {
        order: [
          "Introduction",
          "Guides",
          ["Getting started", "Consuming the library", "Contributing", "Writing stories", "Architecture"],
          "Foundations",
          ["Colors", "Typography", "Spacing, radius and elevation", "Motion", "Icons", "Brands"],
          "Components",
          "Charts",
          "AI elements",
          "Examples",
        ],
      },
    },
    docs: { toc: true },
  },
}

export default preview
