import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const iconButtonVariants = cva(
  "inline-flex items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[rgba(176,176,176,0.4)] text-neutral-600 hover:bg-neutral-300 focus-visible:outline-neutral-400",
        primary:
          "bg-primary-700 text-white hover:bg-primary-800 focus-visible:outline-primary-700",
        ghost:
          "bg-transparent text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 focus-visible:outline-neutral-400",
      },
      size: {
        sm: "size-7 rounded-md",
        md: "size-[29px] rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {
  icon: ReactNode
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, size, icon, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(iconButtonVariants({ variant, size, className }))}
        {...props}
      >
        {icon}
      </button>
    )
  }
)
IconButton.displayName = "IconButton"

export { IconButton, iconButtonVariants }
