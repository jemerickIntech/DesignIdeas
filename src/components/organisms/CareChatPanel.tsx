import { useRef, useEffect } from "react"
import type { ChatMessage, ViewMode } from "@/types/chat"
import { MessageSquare, Bell } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/atoms/Avatar"
import { ChatBubble } from "@/components/molecules/ChatBubble"
import { ChatInputBar } from "@/components/molecules/ChatInputBar"
import { QuickActions } from "@/components/molecules/QuickActions"

interface CareChatPanelProps {
  messages: ChatMessage[]
  isAiTyping: boolean
  inputValue: string
  onInputChange: (value: string) => void
  onSendMessage: () => void
  onQuickAction?: (action: string) => void
  quickActionsUsed?: boolean
  viewMode?: ViewMode
  className?: string
}

export function CareChatPanel({
  messages,
  isAiTyping,
  inputValue,
  onInputChange,
  onSendMessage,
  onQuickAction,
  quickActionsUsed,
  viewMode = "split",
  className,
}: CareChatPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fullWidth = viewMode === "chat"

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages.length, isAiTyping])

  return (
    <aside
      className={cn(
        "flex flex-col h-full",
        fullWidth
          ? "w-full"
          : "w-[403px] shrink-0 glass-sidebar border-r border-[rgba(209,209,209,0.4)]",
        className
      )}
    >
      {/* Messages area */}
      <div
        className={cn(
          "flex-1 overflow-y-auto",
          fullWidth ? "pt-[41px] pb-4" : "px-[13px] pt-[22px] pb-4"
        )}
      >
        <div className={fullWidth ? "mx-auto max-w-[1136px] px-6" : ""}>
          {messages.map((msg) => (
            <div key={msg.id} className={cn("mb-4", fullWidth && "mb-6")}>
              {msg.sender === "ai" && (
                <div className="flex items-center gap-2 mb-2">
                  <Avatar size="md" src="/assets/faviconcaren.png" alt="CareNGen" />
                  <span className="font-[family-name:var(--font-carengen)] font-medium text-base text-neutral-900 tracking-[-0.4px]">
                    Care Assistant
                  </span>
                </div>
              )}
              <div className={msg.sender === "ai" ? "pl-10" : fullWidth ? "" : ""}>
                <ChatBubble
                  message={msg.text}
                  sender={msg.sender}
                  fullWidth={fullWidth}
                />
                {msg.quickActions && !quickActionsUsed && onQuickAction && (
                  <QuickActions
                    actions={msg.quickActions}
                    onAction={onQuickAction}
                    fullWidth={fullWidth}
                  />
                )}
              </div>
            </div>
          ))}

          {isAiTyping && (
            <div className={cn("mb-4", fullWidth && "mb-6")}>
              <div className="flex items-center gap-2 mb-2">
                <Avatar size="md" src="/assets/faviconcaren.png" alt="CareNGen" />
                <span className="font-[family-name:var(--font-carengen)] font-medium text-base text-neutral-900 tracking-[-0.4px]">
                  Care Assistant
                </span>
              </div>
              <div className="pl-10">
                <ChatBubble message="" sender="ai" isTyping fullWidth={fullWidth} />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area */}
      <div className={fullWidth ? "mx-auto max-w-[1136px] w-full px-6 pb-2" : "px-[13px] pb-2"}>
        <ChatInputBar
          value={inputValue}
          onChange={onInputChange}
          onSend={onSendMessage}
          disabled={isAiTyping}
          fullWidth={fullWidth}
        />
        <div className="flex items-center justify-between pt-2 px-1">
          <button
            type="button"
            className="flex items-center gap-1.5 text-secondary-500 hover:text-secondary-600 transition-colors text-sm font-[family-name:var(--font-carengen)]"
          >
            <MessageSquare className="size-4" />
            <span>Feedback</span>
          </button>
          <button
            type="button"
            className="text-neutral-400 hover:text-neutral-600 transition-colors"
            aria-label="Notifications"
          >
            <Bell className="size-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}
