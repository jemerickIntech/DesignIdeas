import type { QuickAction } from "@/types/chat"
import { cn } from "@/lib/utils"

interface QuickActionsProps {
  actions: QuickAction[]
  onAction: (action: string) => void
  fullWidth?: boolean
  className?: string
}

export function QuickActions({ actions, onAction, fullWidth, className }: QuickActionsProps) {
  return (
    <div className={cn("flex flex-col gap-2", fullWidth ? "mt-3" : "mt-2", className)}>
      {actions.map((action) => (
        <button
          key={action.id}
          type="button"
          onClick={() => onAction(action.action)}
          className={cn(
            "text-left px-4 py-3 rounded-xl border border-secondary-300 text-secondary-700",
            "hover:bg-secondary-50 hover:border-secondary-400 transition-colors",
            "font-[family-name:var(--font-carengen)] text-sm leading-snug",
            fullWidth && "text-base"
          )}
        >
          {action.label}
        </button>
      ))}
    </div>
  )
}
