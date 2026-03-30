import { cn } from "@/lib/utils"

interface PaginationDotsProps {
  count?: number
  activeIndex?: number
  className?: string
}

export function PaginationDots({
  count = 3,
  activeIndex = 0,
  className,
}: PaginationDotsProps) {
  return (
    <div className={cn("flex items-center gap-[7px]", className)}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={cn(
            "size-[10px] rounded-full transition-colors",
            i === activeIndex
              ? "bg-primary-700"
              : "bg-[rgba(209,209,209,0.6)]"
          )}
        />
      ))}
    </div>
  )
}
