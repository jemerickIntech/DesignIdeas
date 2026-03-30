import { type ReactNode, useState } from "react"
import { cn } from "@/lib/utils"
import { Palette, Type, MousePointerClick, FormInput, Navigation, Menu, X } from "lucide-react"

interface NavItem {
  id: string
  label: string
  icon: ReactNode
}

const navItems: NavItem[] = [
  { id: "colors", label: "Colors", icon: <Palette className="h-4 w-4" /> },
  { id: "typography", label: "Typography", icon: <Type className="h-4 w-4" /> },
  { id: "buttons", label: "Buttons", icon: <MousePointerClick className="h-4 w-4" /> },
  { id: "forms", label: "Form Elements", icon: <FormInput className="h-4 w-4" /> },
  { id: "navbar", label: "Navigation", icon: <Navigation className="h-4 w-4" /> },
]

interface SidebarLayoutProps {
  activeSection: string
  onSectionChange: (id: string) => void
  children: ReactNode
}

export function SidebarLayout({ activeSection, onSectionChange, children }: SidebarLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-screen bg-neutral-50">
      {/* Mobile toggle */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden rounded-lg bg-white p-2 shadow-md border border-neutral-200"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle sidebar"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-neutral-200 flex flex-col transition-transform duration-200 lg:relative lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6 border-b border-neutral-100">
          <h1 className="title-lg text-primary-700">ClearedConnect</h1>
          <p className="body-caption text-neutral-500 mt-1">Design System Library</p>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto" role="navigation" aria-label="Design system sections">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onSectionChange(item.id)
                setMobileOpen(false)
              }}
              className={cn(
                "flex items-center gap-3 w-full rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                activeSection === item.id
                  ? "bg-primary-50 text-primary-700"
                  : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
              )}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-neutral-100">
          <p className="body-caption text-neutral-400">v1.0.0 &bull; Atomic Design</p>
        </div>
      </aside>

      {/* Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/20 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-8 lg:p-12">
          {children}
        </div>
      </main>
    </div>
  )
}
