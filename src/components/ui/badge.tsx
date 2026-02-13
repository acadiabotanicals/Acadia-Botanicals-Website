import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 font-sans",
  {
    variants: {
      variant: {
        default: "border-transparent bg-forest text-cream",
        secondary: "border-transparent bg-cream-300 text-forest",
        destructive: "border-transparent bg-destructive text-destructive-foreground",
        outline: "text-foreground border-forest/30",
        gold: "border-transparent bg-gold/10 text-gold-600",
        success: "border-transparent bg-green-100 text-green-800",
        energy: "border-transparent bg-amber-100 text-amber-800",
        relaxation: "border-transparent bg-blue-100 text-blue-800",
        focus: "border-transparent bg-purple-100 text-purple-800",
        sleep: "border-transparent bg-indigo-100 text-indigo-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
