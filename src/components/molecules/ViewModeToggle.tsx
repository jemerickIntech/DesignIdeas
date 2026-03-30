import { PanelLeft, Columns2, PanelRight } from "lucide-react"
import type { ViewMode } from "@/types/chat"
import { cn } from "@/lib/utils"
import { IconButton } from "@/components/atoms/IconButton"

interface ViewModeToggleProps {
  mode: ViewMode
  onModeChange: (mode: ViewMode) => void
  className?: string
}

const modes: { value: ViewMode; icon: typeof PanelLeft; label: string }[] = [
  { value: "chat", icon: PanelLeft, label: "Chat full screen" },
  { value: "split", icon: Columns2, label: "Split view" },
  { value: "app", icon: PanelRight, label: "Application mode" },
]

export function ViewModeToggle({ mode, onModeChange, className }: ViewModeToggleProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-lg border border-[rgba(209,209,209,0.4)] p-0.5",
        className
      )}
    >
      {modes.map(({ value, icon: Icon, label }) => (
        <IconButton
          key={value}
          variant="ghost"
          size="sm"
          icon={<Icon className="size-4" />}
          onClick={() => onModeChange(value)}
          aria-label={label}
          aria-pressed={mode === value}
          className={cn(
            "rounded-md",
            mode === value && "bg-primary-700/10 text-primary-700 hover:bg-primary-700/15"
          )}
        />
      ))}
    </div>
  )
}
