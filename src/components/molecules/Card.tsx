import { type HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
}

export function Card({ title, className, children, ...props }: CardProps) {
  return (
    <div className={cn("rounded-xl border border-neutral-200 bg-white p-6", className)} {...props}>
      {title && <h3 className="title-lg text-neutral-900 mb-4">{title}</h3>}
      {children}
    </div>
  )
}
