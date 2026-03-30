import { useState, useCallback, useRef, useEffect } from "react"
import type { ChatMessage, ViewMode, AppState } from "@/types/chat"
import { CareChatLayout } from "@/components/templates/CareChatLayout"
import { CareChatHeader } from "@/components/organisms/CareChatHeader"
import { CareChatPanel } from "@/components/organisms/CareChatPanel"
import { CarePlanLoader } from "@/components/organisms/CarePlanLoader"
import { CarePlanView } from "@/components/organisms/CarePlanView"
import { WelcomeHero } from "@/components/molecules/WelcomeHero"
import {
  WELCOME_MESSAGE,
  CARE_PLAN_QUICK_ACTIONS,
  GENERATING_RESPONSE,
  SOMETHING_ELSE_RESPONSE,
  getAiResponse,
  getSimulatedDelay,
} from "@/lib/careChat"

let messageId = 0
function nextId() {
  return String(++messageId)
}

export default function CareChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: nextId(),
      sender: "ai",
      text: WELCOME_MESSAGE,
      timestamp: new Date(),
      quickActions: CARE_PLAN_QUICK_ACTIONS,
    },
  ])
  const [viewMode, setViewMode] = useState<ViewMode>("split")
  const [inputValue, setInputValue] = useState("")
  const [isAiTyping, setIsAiTyping] = useState(false)
  const [appState, setAppState] = useState<AppState>("welcome")
  const [quickActionsUsed, setQuickActionsUsed] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleSend = useCallback(() => {
    const text = inputValue.trim()
    if (!text || isAiTyping) return

    const userMsg: ChatMessage = {
      id: nextId(),
      sender: "user",
      text,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInputValue("")
    setIsAiTyping(true)

    timeoutRef.current = setTimeout(() => {
      const aiText = getAiResponse(text)
      const aiMsg: ChatMessage = {
        id: nextId(),
        sender: "ai",
        text: aiText,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMsg])
      setIsAiTyping(false)
    }, getSimulatedDelay())
  }, [inputValue, isAiTyping])

  const handleQuickAction = useCallback(
    (action: string) => {
      if (isAiTyping) return
      setQuickActionsUsed(true)

      const label =
        CARE_PLAN_QUICK_ACTIONS.find((a) => a.action === action)?.label ?? action

      const userMsg: ChatMessage = {
        id: nextId(),
        sender: "user",
        text: label,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, userMsg])
      setIsAiTyping(true)

      const responseText =
        action === "generic-care-plan" ? GENERATING_RESPONSE : SOMETHING_ELSE_RESPONSE

      timeoutRef.current = setTimeout(() => {
        const aiMsg: ChatMessage = {
          id: nextId(),
          sender: "ai",
          text: responseText,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, aiMsg])
        setIsAiTyping(false)

        if (action === "generic-care-plan") {
          setViewMode("split")
          setAppState("generating")
        }
      }, getSimulatedDelay())
    },
    [isAiTyping]
  )

  const handleCarePlanReady = useCallback(() => {
    setAppState("care-plan")
  }, [])

  const rightPanel =
    appState === "generating" ? (
      <CarePlanLoader onComplete={handleCarePlanReady} />
    ) : appState === "care-plan" ? (
      <CarePlanView />
    ) : (
      <WelcomeHero />
    )

  return (
    <CareChatLayout
      viewMode={viewMode}
      header={<CareChatHeader viewMode={viewMode} onViewModeChange={setViewMode} />}
      chatPanel={
        <CareChatPanel
          messages={messages}
          isAiTyping={isAiTyping}
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSendMessage={handleSend}
          onQuickAction={handleQuickAction}
          quickActionsUsed={quickActionsUsed}
          viewMode={viewMode}
        />
      }
      welcomePanel={rightPanel}
    />
  )
}
