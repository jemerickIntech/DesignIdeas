export interface QuickAction {
  id: string
  label: string
  action: string
}

export interface ChatMessage {
  id: string
  sender: "ai" | "user"
  text: string
  timestamp: Date
  quickActions?: QuickAction[]
}

export type ViewMode = "chat" | "split" | "app"

export type AppState = "welcome" | "generating" | "care-plan"
