import { Button } from "@/components/atoms/Button"

const variants = ["primary", "secondary", "accent", "outline", "ghost", "destructive"] as const
const sizes = ["sm", "md", "lg"] as const

export function ButtonShowcase() {
  return (
    <div className="space-y-10">
      {/* Variants */}
      <div>
        <h4 className="title-md text-neutral-900 mb-4">Variants</h4>
        <div className="flex flex-wrap gap-3 items-center">
          {variants.map((v) => (
            <Button key={v} variant={v} className="capitalize">
              {v}
            </Button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h4 className="title-md text-neutral-900 mb-4">Sizes</h4>
        <div className="flex flex-wrap gap-3 items-center">
          {sizes.map((s) => (
            <Button key={s} size={s} className="capitalize">
              {s} Button
            </Button>
          ))}
          <Button size="icon" aria-label="Settings">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
          </Button>
        </div>
      </div>

      {/* States */}
      <div>
        <h4 className="title-md text-neutral-900 mb-4">States</h4>
        <div className="flex flex-wrap gap-3 items-center">
          <Button>Default</Button>
          <Button disabled>Disabled</Button>
          <Button loading>Loading</Button>
        </div>
      </div>

      {/* Full matrix */}
      <div>
        <h4 className="title-md text-neutral-900 mb-4">Variant &times; Size Matrix</h4>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left text-xs font-medium text-neutral-500 pb-3 pr-4">Variant</th>
                {sizes.map((s) => (
                  <th key={s} className="text-left text-xs font-medium text-neutral-500 pb-3 pr-4 capitalize">{s}</th>
                ))}
                <th className="text-left text-xs font-medium text-neutral-500 pb-3">Disabled</th>
              </tr>
            </thead>
            <tbody>
              {variants.map((v) => (
                <tr key={v}>
                  <td className="py-2 pr-4 text-sm font-mono text-neutral-600 capitalize">{v}</td>
                  {sizes.map((s) => (
                    <td key={s} className="py-2 pr-4">
                      <Button variant={v} size={s} className="capitalize">{v}</Button>
                    </td>
                  ))}
                  <td className="py-2">
                    <Button variant={v} size="md" disabled className="capitalize">{v}</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
