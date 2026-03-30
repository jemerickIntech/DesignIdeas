import { Button } from "@/components/atoms/Button"

export function Navbar() {
  return (
    <nav className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-6 py-3">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-primary-500 flex items-center justify-center">
          <span className="text-white font-bold text-sm">CC</span>
        </div>
        <span className="title-base text-neutral-900">ClearedConnect</span>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm">About</Button>
        <Button variant="ghost" size="sm">Features</Button>
        <Button variant="ghost" size="sm">Contact</Button>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">Sign In</Button>
        <Button variant="primary" size="sm">Join Now</Button>
      </div>
    </nav>
  )
}
