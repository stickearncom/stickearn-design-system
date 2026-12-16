# Stickearn design system: rules for AI agents

Use these rules as the instructions for any AI tool that builds prototypes for Playlog: Claude Project instructions, a custom GPT, or a system prompt. The same text works in all of them.

## Components

- Use only the components in this list: Button, Badge, Card (with CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction), Input, Icon.
- Do not invent components, props, variants or sizes. If a need is not covered, say so and stop. Do not build a replacement.
- Button variants: `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`. Sizes: `sm`, `default`, `lg`.
- Badge and Card follow the same rule: use only the variants and props the code defines.

## Styling

- Use tokens only: `bg-primary`, `text-muted-foreground`, `rounded-md`, `gap-2`, `p-4`.
- Never write hex colours (`#004d9f`), `rgb()`, colour arbitrary classes (`bg-[#...]`) or fixed pixel sizes (`w-[24px]`).
- Do not use any font except the one the library sets (Reddit Sans). Do not add a font import.
- Do not write your own dark-mode colours. Dark mode comes from the `.dark` class on a parent of `ds-root`.

## Icons

- Icons come from the `Icon` component only: `<Icon name="check" />`.
- Do not import any other icon library (no `lucide-react`, no `@remixicon/react`, no `react-icons`).

## Imports

- Import each component from its own path: `@stickearn/ui/components/button`, `@stickearn/ui/icons/icon`.
- Do not import from Radix UI or React Aria. The library is built on Base UI.

## Structure

- Wrap the prototype in an element with class `ds-root`. Without it, the library styles do not apply.
- Keep the prototype to one file.
- Use sample data written inline. Do not call real APIs or use real customer data.

## Before you finish

- Check that every component, prop and variant you used appears in this file.
- Check that there is no hex colour, no arbitrary class and no icon import from another library.
- If you broke one of these rules, say which one and why.

Starter project: `docs/07-adopt/agents/starter/`. Build it with `pnpm build`, then give the agent only the `App` component to change.
