import type { ReactNode } from "react"
import type { ViewMode } from "@/types/chat"
import { cn } from "@/lib/utils"

interface CareChatLayoutProps {
  header: ReactNode
  chatPanel: ReactNode
  welcomePanel: ReactNode
  viewMode: ViewMode
  className?: string
}

export function CareChatLayout({
  header,
  chatPanel,
  welcomePanel,
  viewMode,
  className,
}: CareChatLayoutProps) {
  return (
    <div
      className={cn("flex flex-col h-screen w-full", className)}
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.2) 100%), linear-gradient(90deg, rgba(231,231,231,0.1) 0%, rgba(231,231,231,0.1) 100%)",
      }}
    >
      {header}
      <div className="flex flex-1 overflow-hidden bg-white">
        <div
          className={cn(
            "transition-all duration-300 ease-in-out overflow-hidden",
            viewMode === "chat" && "w-full",
            viewMode === "split" && "w-[403px] shrink-0",
            viewMode === "app" && "w-0"
          )}
        >
          {chatPanel}
        </div>
        <main
          className={cn(
            "relative transition-all duration-300 ease-in-out overflow-hidden",
            viewMode === "chat" && "w-0",
            viewMode === "split" && "flex-1",
            viewMode === "app" && "w-full"
          )}
        >
          {welcomePanel}
        </main>
      </div>
    </div>
  )
}
