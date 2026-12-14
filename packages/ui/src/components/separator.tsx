import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "@stickearn/ui/lib/utils" // Playlog: brand-aware merger

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-horizontal:h-(--ds-border-width) data-horizontal:w-full data-vertical:w-(--ds-border-width) data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
