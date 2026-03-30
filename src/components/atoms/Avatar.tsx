import { forwardRef, type ImgHTMLAttributes } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const avatarVariants = cva(
  "inline-flex items-center justify-center rounded-full overflow-hidden shrink-0",
  {
    variants: {
      size: {
        sm: "size-6",
        md: "size-8",
        lg: "size-12",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

export interface AvatarProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "size">,
    VariantProps<typeof avatarVariants> {
  fallback?: string
}

const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, size, src, alt, fallback, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          avatarVariants({ size }),
          "shadow-[0px_1px_4px_rgba(0,0,0,0.25),0px_2px_12px_rgba(0,0,0,0.04)]",
          className
        )}
      >
        {src ? (
          <img
            src={src}
            alt={alt ?? ""}
            className="size-full object-cover"
            {...props}
          />
        ) : (
          <span className="flex items-center justify-center size-full bg-primary-700 text-white text-xs font-semibold font-[family-name:var(--font-carengen)]">
            {fallback ?? "AI"}
          </span>
        )}
      </div>
    )
  }
)
Avatar.displayName = "Avatar"

export { Avatar, avatarVariants }
