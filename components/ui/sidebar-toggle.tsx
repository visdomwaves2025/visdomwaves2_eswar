"use client"

import { PanelLeft, PanelRight } from "lucide-react"
import { useSidebar } from "./sidebar"

export function SidebarToggle() {
  const { state, open, toggleSidebar } = useSidebar()
  const isExpanded = state === "expanded" || open

  return (
    <button
      onClick={toggleSidebar}
      className="text-muted-foreground transition-colors p-2 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
    >
      {isExpanded ? (
        <PanelLeft className="h-6 w-6" />
      ) : (
        <PanelRight className="h-6 w-6" />
      )}
    </button>
  )
}
