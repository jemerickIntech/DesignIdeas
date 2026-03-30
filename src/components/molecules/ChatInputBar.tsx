import { type KeyboardEvent } from "react"
import { Mic, Send, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { IconButton } from "@/components/atoms/IconButton"

interface ChatInputBarProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  onMicClick?: () => void
  placeholder?: string
  disabled?: boolean
  fullWidth?: boolean
  className?: string
}

export function ChatInputBar({
  value,
  onChange,
  onSend,
  onMicClick,
  placeholder = "Type your thoughts here... I'm listening",
  disabled,
  fullWidth,
  className,
}: ChatInputBarProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey && value.trim()) {
      e.preventDefault()
      onSend()
    }
  }

  const canSend = value.trim().length > 0

  if (fullWidth) {
    return (
      <div
        className={cn(
          "glass-input flex items-center gap-3 rounded-2xl border border-[rgba(255,255,255,0.5)] shadow-[0px_0px_4px_rgba(0,0,0,0.25),0px_8px_32px_rgba(0,0,0,0.06)] px-3 py-3",
          className
        )}
      >
        <IconButton
          variant="default"
          size="sm"
          icon={<Mic className="size-4" />}
          onClick={onMicClick}
          aria-label="Voice input"
          className="size-9 rounded-xl"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className="flex-1 bg-transparent text-base text-[rgba(51,51,51,0.7)] placeholder:text-[rgba(51,51,51,0.5)] font-[family-name:var(--font-carengen)] outline-none"
        />
        <IconButton
          variant="primary"
          size="sm"
          icon={<Send className="size-4" />}
          onClick={onSend}
          disabled={disabled || !canSend}
          aria-label="Send message"
          className={cn("size-9 rounded-xl", !canSend && "opacity-30")}
        />
      </div>
    )
  }

  return (
    <div
      className={cn(
        "glass-input rounded-2xl border border-[rgba(255,255,255,0.5)] shadow-[0px_8px_32px_rgba(0,0,0,0.06)] p-3",
        className
      )}
    >
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-[rgba(51,51,51,0.5)] font-[family-name:var(--font-carengen)] outline-none mb-3"
      />
      <div className="flex items-center justify-between">
        <button
          type="button"
          className="text-neutral-400 hover:text-neutral-600 transition-colors"
          aria-label="Attach file"
        >
          <Plus className="size-4" />
        </button>
        <div className="flex items-center gap-2">
          <IconButton
            variant="default"
            icon={<Mic className="size-4" />}
            onClick={onMicClick}
            aria-label="Voice input"
          />
          <IconButton
            variant="primary"
            icon={<Send className="size-[14px]" />}
            onClick={onSend}
            disabled={disabled || !canSend}
            aria-label="Send message"
          />
        </div>
      </div>
    </div>
  )
}
