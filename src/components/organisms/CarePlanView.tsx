import { useState } from "react"
import { AlertTriangle, ChevronDown, ChevronRight, Shield, Clock, Stethoscope } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/atoms/Badge"

/* ── Static care plan data ─────────────────────── */

interface Task {
  title: string
  details: string
}

interface PrioritySection {
  title: string
  icon: React.ReactNode
  urgency: "High" | "Medium"
  progress: number
  description: string
  tasks: Task[]
}

const PRIORITY_SECTIONS: PrioritySection[] = [
  {
    title: "Safety Assessment",
    icon: <Shield className="size-5" />,
    urgency: "High",
    progress: 35,
    description:
      "Home environment needs immediate safety modifications to prevent falls and ensure secure living conditions.",
    tasks: [
      { title: "Install grab bars in bathroom and hallways", details: "Priority areas: main bathroom shower, toilet area, hallway to bedroom. Use stainless steel bars rated for 250+ lbs." },
      { title: "Remove trip hazards and secure loose rugs", details: "Survey all rooms for loose cables, raised thresholds, and unsecured rugs. Apply non-slip backing or remove entirely." },
    ],
  },
  {
    title: "Daily Care Routine",
    icon: <Clock className="size-5" />,
    urgency: "High",
    progress: 20,
    description:
      "Establishing a consistent daily routine is essential for cognitive stability and emotional well-being.",
    tasks: [
      { title: "Create morning hygiene and dressing schedule", details: "Set consistent wake time. Lay out clothes night before. Use visual cue cards for each step." },
      { title: "Plan nutritious meal schedule with supervision", details: "3 meals + 2 snacks daily. Monitor hydration. Consider finger foods if utensil use declines." },
      { title: "Schedule meaningful activities and rest periods", details: "Alternate stimulating activities (puzzles, music) with quiet rest. Limit naps to 30 min to preserve nighttime sleep." },
    ],
  },
  {
    title: "Medical Care Coordination",
    icon: <Stethoscope className="size-5" />,
    urgency: "Medium",
    progress: 50,
    description:
      "Coordinate with healthcare providers to ensure medications, appointments, and treatments stay on track.",
    tasks: [
      { title: "Organize medication schedule and reminders", details: "Use a weekly pill organizer. Set phone alarms for each dose. Keep an updated medication list for all providers." },
      { title: "Schedule follow-up appointments with specialists", details: "Neurologist visit every 3 months. Primary care every 6 months. Ensure caregiver attends to take notes." },
    ],
  },
]

const TABS = ["Guidance", "Information", "Resources"] as const
const SUB_TABS = ["Care Overview", "Immediate priorities"] as const

/* ── Component ─────────────────────────────────── */

interface CarePlanViewProps {
  className?: string
}

export function CarePlanView({ className }: CarePlanViewProps) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("Guidance")
  const [activeSubTab, setActiveSubTab] = useState<(typeof SUB_TABS)[number]>("Immediate priorities")
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set([0]))

  const toggleSection = (index: number) => {
    setExpandedSections((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return (
    <div className={cn("flex flex-col h-full overflow-hidden", className)}>
      {/* Gradient header */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-500 px-8 pt-8 pb-6">
        <h1 className="font-[family-name:var(--font-carengen)] font-bold text-2xl text-white mb-1">
          Care Recipient's Care Plan for Alzheimer
        </h1>
        <p className="font-[family-name:var(--font-carengen)] text-sm text-white/70">
          Generated on {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </p>
      </div>

      {/* Tab navigation */}
      <div className="border-b border-neutral-200 px-8">
        <div className="flex gap-6">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "py-3 font-[family-name:var(--font-carengen)] text-sm font-medium border-b-2 transition-colors",
                activeTab === tab
                  ? "border-primary-500 text-primary-700"
                  : "border-transparent text-neutral-400 hover:text-neutral-600"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "Guidance" && (
          <div className="px-8 py-5">
            {/* Sub-tabs */}
            <div className="flex gap-2 mb-5">
              {SUB_TABS.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setActiveSubTab(sub)}
                  className={cn(
                    "px-4 py-2 rounded-lg font-[family-name:var(--font-carengen)] text-sm font-medium transition-colors",
                    activeSubTab === sub
                      ? "bg-primary-700 text-white"
                      : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  )}
                >
                  {sub}
                </button>
              ))}
            </div>

            {/* Alert banner */}
            {activeSubTab === "Immediate priorities" && (
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-warning-50 border border-warning-200 mb-6">
                <AlertTriangle className="size-5 text-warning-500 shrink-0" />
                <p className="font-[family-name:var(--font-carengen)] text-sm text-warning-700">
                  This plan requires immediate attention in {PRIORITY_SECTIONS.filter((s) => s.urgency === "High").length + 1} areas
                </p>
              </div>
            )}

            {/* Priority sections */}
            <div className="space-y-4">
              {PRIORITY_SECTIONS.map((section, idx) => {
                const isExpanded = expandedSections.has(idx)
                return (
                  <div key={section.title} className="border border-neutral-200 rounded-xl overflow-hidden">
                    {/* Section header */}
                    <button
                      type="button"
                      onClick={() => toggleSection(idx)}
                      className="w-full flex items-center gap-3 px-5 py-4 hover:bg-neutral-50 transition-colors"
                    >
                      {isExpanded ? (
                        <ChevronDown className="size-4 text-neutral-400 shrink-0" />
                      ) : (
                        <ChevronRight className="size-4 text-neutral-400 shrink-0" />
                      )}
                      <span className="text-neutral-500">{section.icon}</span>
                      <span className="font-[family-name:var(--font-carengen)] font-semibold text-sm text-neutral-900 flex-1 text-left">
                        {section.title}
                      </span>
                      <Badge variant={section.urgency === "High" ? "danger" : "warning"}>
                        {section.urgency}
                      </Badge>
                    </button>

                    {/* Expanded content */}
                    {isExpanded && (
                      <div className="px-5 pb-5 pt-0">
                        {/* Progress bar */}
                        <div className="mb-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-[family-name:var(--font-carengen)] text-xs text-neutral-400">
                              Progress
                            </span>
                            <span className="font-[family-name:var(--font-carengen)] text-xs font-medium text-neutral-600">
                              {section.progress}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all",
                                section.urgency === "High"
                                  ? "bg-danger-500"
                                  : "bg-warning-500"
                              )}
                              style={{ width: `${section.progress}%` }}
                            />
                          </div>
                        </div>

                        <p className="font-[family-name:var(--font-carengen)] text-sm text-neutral-500 mb-4">
                          {section.description}
                        </p>

                        {/* Tasks */}
                        <div className="space-y-2">
                          {section.tasks.map((task) => (
                            <div
                              key={task.title}
                              className="flex items-start gap-3 px-4 py-3 rounded-lg bg-neutral-50 border border-neutral-100"
                            >
                              <div className="size-5 rounded border-2 border-neutral-300 shrink-0 mt-0.5" />
                              <div className="flex-1 min-w-0">
                                <p className="font-[family-name:var(--font-carengen)] text-sm font-medium text-neutral-800">
                                  {task.title}
                                </p>
                                <button
                                  type="button"
                                  className="font-[family-name:var(--font-carengen)] text-xs text-secondary-500 hover:text-secondary-600 mt-1 transition-colors"
                                >
                                  View task details
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {activeTab === "Information" && (
          <div className="px-8 py-8 text-center">
            <p className="font-[family-name:var(--font-carengen)] text-neutral-400 text-sm">
              Information content coming soon
            </p>
          </div>
        )}

        {activeTab === "Resources" && (
          <div className="px-8 py-8 text-center">
            <p className="font-[family-name:var(--font-carengen)] text-neutral-400 text-sm">
              Resources content coming soon
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
