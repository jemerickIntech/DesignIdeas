import { useState, useEffect, useRef } from "react"
import { Heart, Check } from "lucide-react"
import { cn } from "@/lib/utils"

const STEPS = [
  "Analyzing care needs",
  "Assessing safety priorities",
  "Finding support options",
  "Building your care plan",
]

const STEP_INTERVAL = 2000
const TOTAL_DURATION = STEPS.length * STEP_INTERVAL

interface CarePlanLoaderProps {
  onComplete: () => void
  className?: string
}

export function CarePlanLoader({ onComplete, className }: CarePlanLoaderProps) {
  const [completedSteps, setCompletedSteps] = useState(0)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    for (let i = 0; i < STEPS.length; i++) {
      timers.push(
        setTimeout(() => {
          setCompletedSteps(i + 1)
        }, (i + 1) * STEP_INTERVAL)
      )
    }

    timers.push(
      setTimeout(() => {
        onCompleteRef.current()
      }, TOTAL_DURATION + 800)
    )

    return () => timers.forEach(clearTimeout)
  }, [])

  const progress = Math.min((completedSteps / STEPS.length) * 100, 100)

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center h-full px-8",
        className
      )}
    >
      <div className="w-full max-w-md flex flex-col items-center">
        {/* Heart icon */}
        <div className="size-16 rounded-2xl bg-primary-100 flex items-center justify-center mb-6">
          <Heart className="size-8 text-primary-500 fill-primary-500" />
        </div>

        {/* Title */}
        <h2 className="font-[family-name:var(--font-carengen)] font-bold text-2xl text-neutral-900 mb-2 text-center">
          Creating your care plan
        </h2>
        <p className="font-[family-name:var(--font-carengen)] text-sm text-neutral-500 mb-8 text-center">
          We're putting together a personalized plan based on your needs
        </p>

        {/* Progress bar */}
        <div className="w-full h-2 bg-neutral-100 rounded-full mb-8 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-400 transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Step cards */}
        <div className="w-full space-y-3 mb-8">
          {STEPS.map((step, i) => {
            const isDone = i < completedSteps
            const isActive = i === completedSteps && completedSteps < STEPS.length

            return (
              <div
                key={step}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300",
                  isDone
                    ? "border-success-200 bg-success-50"
                    : isActive
                      ? "border-primary-200 bg-primary-100/40"
                      : "border-neutral-100 bg-white"
                )}
              >
                {/* Status icon */}
                <div
                  className={cn(
                    "size-6 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300",
                    isDone
                      ? "bg-success-500"
                      : isActive
                        ? "bg-primary-500"
                        : "bg-neutral-200"
                  )}
                >
                  {isDone ? (
                    <Check className="size-3.5 text-white" strokeWidth={3} />
                  ) : isActive ? (
                    <span className="size-2 rounded-full bg-white animate-pulse" />
                  ) : (
                    <span className="size-2 rounded-full bg-neutral-400" />
                  )}
                </div>

                {/* Step label */}
                <span
                  className={cn(
                    "font-[family-name:var(--font-carengen)] text-sm transition-colors duration-300",
                    isDone
                      ? "text-success-700 font-medium"
                      : isActive
                        ? "text-primary-700 font-medium"
                        : "text-neutral-400"
                  )}
                >
                  {step}
                </span>

                {/* Active dots animation */}
                {isActive && (
                  <div className="ml-auto flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-primary-400 animate-bounce [animation-delay:0ms]" />
                    <span className="size-1.5 rounded-full bg-primary-400 animate-bounce [animation-delay:150ms]" />
                    <span className="size-1.5 rounded-full bg-primary-400 animate-bounce [animation-delay:300ms]" />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Footer text */}
        <p className="font-[family-name:var(--font-carengen)] text-xs text-neutral-400 text-center">
          Your plan is being tailored to provide the best support
        </p>
      </div>
    </div>
  )
}
