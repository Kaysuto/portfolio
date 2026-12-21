import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/*
  Le fond des boutons est un pseudo-élément taillé en biais, du même angle que
  les gouttières de la planche : le texte et l'anneau de focus, eux, restent
  droits. Une couleur de fond se change donc avec `before:bg-…`.
*/
const buttonVariants = cva(
  "group/bouton relative isolate inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-bold before:absolute before:inset-0 before:-z-10 before:-skew-x-[8deg] before:border-2 before:transition-colors before:duration-150 active:translate-y-px disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-[1.125rem] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "text-primary-foreground before:border-[#281a2b] before:bg-primary hover:before:bg-[color-mix(in_oklch,var(--primary),white_28%)]",
        outline:
          "text-foreground before:border-foreground before:bg-background hover:before:bg-muted",
        ghost: "text-foreground before:border-transparent hover:before:bg-muted",
      },
      size: {
        default: "h-11 px-5 text-base",
        lg: "h-13 px-7 text-lg",
        icon: "size-11 before:skew-x-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
