import { cn } from "@/lib/utils"
import { TypingIndicator } from "@/components/atoms/TypingIndicator"

interface ChatBubbleProps {
  message: string
  sender: "ai" | "user"
  isTyping?: boolean
  fullWidth?: boolean
  className?: string
}

export function ChatBubble({ message, sender, isTyping, fullWidth, className }: ChatBubbleProps) {
  const isAi = sender === "ai"

  return (
    <div
      className={cn(
        "px-[22px] py-[15px]",
        fullWidth
          ? isAi
            ? "w-full rounded-md bg-white border border-[#e5e5e5] text-[rgba(51,51,51,0.7)]"
            : "w-fit ml-auto rounded-tl-md rounded-tr-2xl rounded-bl-md rounded-br-md bg-primary-700 text-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]"
          : isAi
            ? "max-w-[330px] rounded-md bg-white border border-[rgba(209,209,209,0.4)] text-[rgba(51,51,51,0.7)]"
            : "max-w-[330px] rounded-md bg-primary-700 text-white ml-auto",
        className
      )}
    >
      {isTyping ? (
        <TypingIndicator />
      ) : (
        <div
          className={cn(
            "font-[family-name:var(--font-carengen)] leading-[22.75px] whitespace-pre-line",
            fullWidth ? "text-base" : "text-sm",
            fullWidth && !isAi && "text-sm"
          )}
        >
          {message.split("\n\n").map((paragraph, i) => (
            <p key={i} className={i > 0 ? "mt-2" : ""}>
              {paragraph}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}
