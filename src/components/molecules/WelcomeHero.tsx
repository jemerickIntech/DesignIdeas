import { cn } from "@/lib/utils"
import { PaginationDots } from "@/components/atoms/PaginationDots"

interface WelcomeHeroProps {
  className?: string
}

export function WelcomeHero({ className }: WelcomeHeroProps) {
  return (
    <div className={cn("relative size-full overflow-hidden", className)}>
      {/* Gradient blur overlays */}
      <div className="absolute -left-[58px] -top-[38px] size-[384px] rounded-full bg-[rgba(255,231,213,0.4)] blur-[80px]" />
      <div className="absolute -right-[121px] top-[24px] size-[320px] rounded-full bg-[rgba(192,41,14,0.1)] blur-[80px]" />
      <div className="absolute -bottom-[140px] -left-[82px] size-[288px] rounded-full bg-[rgba(253,203,171,0.4)] blur-[80px]" />
      <div className="absolute -bottom-[100px] right-[50px] size-[288px] rounded-full bg-[rgba(255,231,213,0.3)] blur-[80px]" />

      {/* Centered content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* Orbit rings */}
        <div className="relative flex items-center justify-center">
          <div className="absolute size-[330px] rounded-full border border-[rgba(233,229,226,0.6)]" />
          <div className="absolute size-[248px] rounded-full border border-[rgba(233,229,226,0.4)]" />

          {/* Orbit dots */}
          <div className="absolute size-2 rounded-full bg-[rgba(221,216,212,0.5)]" style={{ top: "-5px", right: "40px" }} />
          <div className="absolute size-2 rounded-full bg-[rgba(221,216,212,0.5)]" style={{ top: "40px", right: "-5px" }} />
          <div className="absolute size-2 rounded-full bg-[rgba(221,216,212,0.5)]" style={{ bottom: "40px", right: "-5px" }} />
          <div className="absolute size-2 rounded-full bg-[rgba(221,216,212,0.5)]" style={{ bottom: "-5px", right: "40px" }} />
          <div className="absolute size-2 rounded-full bg-[rgba(221,216,212,0.5)]" style={{ bottom: "40px", left: "-5px" }} />
          <div className="absolute size-2 rounded-full bg-[rgba(221,216,212,0.5)]" style={{ top: "40px", left: "-5px" }} />
          <div className="absolute size-2 rounded-full bg-[rgba(221,216,212,0.5)]" style={{ top: "-5px", left: "40px" }} />
          <div className="absolute size-2 rounded-full bg-[rgba(221,216,212,0.5)]" style={{ bottom: "-5px", left: "40px" }} />

          {/* Welcome text */}
          <div className="relative z-10 text-center font-[family-name:var(--font-carengen)] text-[30px] font-semibold leading-[37.5px]">
            <p className="text-[#4f4945]">
              Hello! I'm your <span className="text-primary-700">CareNGen</span> care
            </p>
            <p className="text-primary-700">planning assistant</p>
          </div>
        </div>

        {/* Pagination dots */}
        <PaginationDots count={3} activeIndex={0} className="mt-12" />
      </div>
    </div>
  )
}
