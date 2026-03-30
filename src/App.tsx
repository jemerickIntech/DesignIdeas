import { useState, useEffect } from "react"
import DesignSystem from "@/pages/DesignSystem"
import CareChat from "@/pages/CareChat"

function getPage() {
  return window.location.hash === "#design-system" ? "design-system" : "care-chat"
}

function App() {
  const [page, setPage] = useState(getPage)

  useEffect(() => {
    const onHashChange = () => setPage(getPage())
    window.addEventListener("hashchange", onHashChange)
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [])

  if (page === "design-system") return <DesignSystem />
  return <CareChat />
}

export default App
