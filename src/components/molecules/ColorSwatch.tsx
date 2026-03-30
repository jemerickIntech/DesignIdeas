import { contrastRatio, wcagRating } from "@/lib/utils"

interface ColorSwatchProps {
  hex: string
  shade: string
  familyKey: string
}

export function ColorSwatch({ hex, shade, familyKey }: ColorSwatchProps) {
  const onWhite = contrastRatio(hex, "#ffffff")
  const onBlack = contrastRatio(hex, "#000000")
  const ratingWhite = wcagRating(onWhite)
  const ratingBlack = wcagRating(onBlack)
  const textColor = onWhite > onBlack ? "#ffffff" : "#000000"
  const bestRating = onWhite > onBlack ? ratingWhite : ratingBlack
  const bestRatio = Math.max(onWhite, onBlack)

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="relative h-20 w-full rounded-lg flex items-end p-2 group cursor-default"
        style={{ backgroundColor: hex }}
        title={`${familyKey}-${shade}: ${hex}`}
      >
        <span className="text-xs font-mono font-medium" style={{ color: textColor }}>
          {hex}
        </span>
        <div
          className="absolute top-2 right-2 text-[10px] font-bold rounded px-1 py-0.5"
          style={{ color: textColor }}
        >
          {bestRating.aaa ? "AAA" : bestRating.aa ? "AA" : bestRating.aaLarge ? "AA-L" : "Fail"}
        </div>
      </div>
      <div className="flex justify-between items-center px-0.5">
        <span className="text-xs font-medium text-neutral-700">{shade}</span>
        <span className="text-[10px] text-neutral-500 font-mono">{bestRatio.toFixed(1)}:1</span>
      </div>
    </div>
  )
}
