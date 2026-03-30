import type { QuickAction } from "@/types/chat"

export const WELCOME_MESSAGE =
  "Hello! I'm your CareNGen care planning assistant. I'm here to help you create a personalized care plan for your loved one.\n\nCaregiving is a journey, and having the right plan makes all the difference. To get started, could you tell me what you are looking for?\n\nTake your time -- you could select from my recommendations or just type."

export const CARE_PLAN_QUICK_ACTIONS: QuickAction[] = [
  { id: "qa-1", label: "I'd like to see a generic care plan", action: "generic-care-plan" },
  { id: "qa-2", label: "I'm looking for something else", action: "something-else" },
]

export const GENERATING_RESPONSE =
  "Great choice! I'm now generating a personalized care plan for you. This will include safety assessments, daily care routines, and medical care coordination.\n\nPlease give me a moment while I put everything together."

export const SOMETHING_ELSE_RESPONSE =
  "Of course! I'm here to help with whatever you need. Could you tell me more about what you're looking for? For example:\n\n• Daily care routines and schedules\n• Medical appointment coordination\n• Emotional support resources\n• Financial planning for care\n\nJust let me know and I'll guide you through it."

const AI_RESPONSES: string[] = [
  "I understand your concerns. Let me help you create a personalized care plan that addresses those needs.",
  "That's a great question about your care options. Based on what you've shared, I'd recommend we start by looking at daily care routines.",
  "I'm here to support you through this journey. Let's explore the best approach for your situation together.",
  "Thank you for sharing that. Here are some care planning recommendations based on your needs.",
  "I appreciate you opening up. Let's work together on building a care plan that works for everyone involved.",
  "That's an important consideration. A good care plan should address both physical and emotional well-being.",
  "I can help with that. Let me outline some options that other caregivers have found helpful in similar situations.",
]

export function getAiResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase()

  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return "Hello! It's wonderful to connect with you. How can I assist you with your care planning today?"
  }
  if (lower.includes("help")) {
    return "Of course! I'm here to help. Could you tell me more about what specific area of care planning you'd like to explore? For example, daily routines, medical care, emotional support, or resource planning."
  }
  if (lower.includes("plan")) {
    return "Great, let's start building your care plan. First, could you tell me a bit about the person you're caring for? Understanding their needs will help me provide the most relevant guidance."
  }
  if (lower.includes("thank")) {
    return "You're welcome! Remember, I'm always here whenever you need guidance on your caregiving journey. Don't hesitate to reach out."
  }

  return AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)]
}

export function getSimulatedDelay(): number {
  return 1500 + Math.random() * 1000
}
