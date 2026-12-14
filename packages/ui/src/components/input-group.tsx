import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@stickearn/ui/lib/utils" // Playlog: brand-aware merger

import { Button } from "@stickearn/ui/components/button"
import { Input } from "@stickearn/ui/components/input"
import { Textarea } from "@stickearn/ui/components/textarea"

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        // Playlog: COMPONENT-SPECS Input Group. Looks like Input: 40 high, card fill, 1px --input border, radius 4, flat.
        "group/input-group relative flex h-10 w-full min-w-0 items-center rounded-md border-(length:--ds-border-width) border-input bg-card text-body-sm transition-colors duration-(--ds-duration-fast) ease-out hover:border-foreground",
        // Playlog: the focus ring goes on the wrapper while its control has focus.
        "has-[[data-slot=input-group-control]:focus-visible]:outline-(length:--ds-focus-ring-width) has-[[data-slot=input-group-control]:focus-visible]:outline-offset-(--ds-focus-ring-offset) has-[[data-slot=input-group-control]:focus-visible]:outline-solid has-[[data-slot=input-group-control]:focus-visible]:outline-ring",
        // Playlog: invalid edge pl-danger-text; disabled dims the whole group.
        "has-[[data-slot][aria-invalid=true]]:border-danger-text has-[[data-slot=input-group-control]:disabled]:pointer-events-none has-[[data-slot=input-group-control]:disabled]:opacity-(--ds-opacity-disabled)",
        "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto",
        "has-[>[data-align=inline-end]]:[&>input]:pr-2 has-[>[data-align=inline-start]]:[&>input]:pl-2",
        className
      )}
      {...props}
    />
  )
}

const inputGroupAddonVariants = cva(
  // Playlog: inline addons inside the one border, no dividers. Text and icons muted-foreground, icons 16.
  "flex h-auto cursor-text items-center justify-center gap-2 text-body-sm text-muted-foreground select-none [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start": "order-first pl-3 has-[>button]:pl-2",
        "inline-end": "order-last pr-3 has-[>button]:pr-2",
        "block-start": "order-first w-full justify-start px-3 pt-2",
        "block-end": "order-last w-full justify-start px-3 pb-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus()
      }}
      {...props}
    />
  )
}

// Playlog: buttons inside a group are Button ghost at xs (24) or icon-xs; sm and icon-sm (32) also work.
function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size" | "type"> & {
  size?: "xs" | "sm" | "icon-xs" | "icon-sm"
  type?: "button" | "submit" | "reset"
}) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      size={size}
      className={cn("shrink-0", className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-body-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

// Playlog: the control drops its own border, fill, hover and ring; the wrapper draws them.
const groupControl =
  "flex-1 rounded-(--ds-radius-0) border-0 bg-transparent hover:border-transparent focus-visible:outline-none disabled:opacity-100 aria-invalid:border-0"

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(groupControl, "h-full", className)}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(groupControl, "py-2", className)}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}
