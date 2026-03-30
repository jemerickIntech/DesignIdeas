import type { ViewMode } from "@/types/chat"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/atoms/Avatar"
import { Badge } from "@/components/atoms/Badge"
import { ViewModeToggle } from "@/components/molecules/ViewModeToggle"

interface CareChatHeaderProps {
  viewMode: ViewMode
  onViewModeChange: (mode: ViewMode) => void
  className?: string
}

export function CareChatHeader({ viewMode, onViewModeChange, className }: CareChatHeaderProps) {
  return (
    <header
      className={cn(
        "relative h-14 w-full border-b border-[rgba(255,255,255,0.3)] shadow-[0px_8px_32px_rgba(0,0,0,0.06)]",
        className
      )}
    >
      <div className="absolute inset-0 glass-header" />
      <div className="relative flex items-center justify-between h-full px-5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <Avatar size="md" src="/assets/faviconcaren.png" alt="CareNGen" />
            <span className="font-[family-name:var(--font-carengen)] text-sm text-[#3a3532]">
              CareNGen
            </span>
          </div>
          <Badge
            variant="neutral"
            className="bg-white text-[rgba(51,51,51,0.5)] shadow-[0px_1px_3px_rgba(0,0,0,0.12)] text-xs"
          >
            v.1.0
          </Badge>
        </div>
        <ViewModeToggle mode={viewMode} onModeChange={onViewModeChange} />
      </div>
    </header>
  )
}
