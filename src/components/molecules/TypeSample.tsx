interface TypeSampleProps {
  token: string
  cssClass: string
  font: string
  size: string
  lineHeight: string
  weight: string
}

export function TypeSample({ token, cssClass, font, size, lineHeight, weight }: TypeSampleProps) {
  return (
    <div className="grid grid-cols-[120px_200px_1fr] items-center gap-4 py-3 border-b border-neutral-100 last:border-0">
      <span className="text-sm font-medium text-primary-600 font-mono">{token}</span>
      <div className="flex flex-col gap-0.5">
        <span className="text-xs text-neutral-600">{font} - {weight}</span>
        <span className="text-xs text-neutral-400 font-mono">{size} / {lineHeight}</span>
      </div>
      <span className={cssClass}>Lorem ipsum dolor sit</span>
    </div>
  )
}
