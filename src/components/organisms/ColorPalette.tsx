import { ColorSwatch } from "@/components/molecules/ColorSwatch"
import type { ColorFamily } from "@/tokens/colors"

interface ColorPaletteProps {
  family: ColorFamily
}

export function ColorPalette({ family }: ColorPaletteProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-4">
        <h3 className="title-md text-neutral-900">{family.name}</h3>
        <span className="text-xs text-neutral-400 font-mono">{family.key}</span>
      </div>
      <div className="grid grid-cols-5 lg:grid-cols-10 gap-3">
        {family.shades.map((s) => (
          <ColorSwatch key={s.shade} hex={s.hex} shade={s.shade} familyKey={family.key} />
        ))}
      </div>
    </div>
  )
}
