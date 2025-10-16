"use client"

import type React from "react"
import { DashboardSidebar } from "@/components/sidebar/dashboard-sidebar"
import { RightSidebarProvider } from "@/components/ui/right-sidebar"
import { RightSidebar } from "@/components/sidebar/right-sidebar"
import { TopBar } from "@/components/navigation/top-bar"
import { SidebarInset, SidebarProvider, useSidebar } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import { SidebarStateProvider, useSidebarState } from "@/contexts/sidebar-context"
import { useIsMobile } from "@/hooks/use-mobile"

interface DashboardLayoutProps {
  children: React.ReactNode
}

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { isOpen, isCollapsed } = useSidebarState()
  const isMobile = useIsMobile()
  
  return (
    <div className="min-h-screen bg-gray-50 w-full overflow-x-hidden">
      {/* Sidebar - Always rendered but controlled by DashboardSidebar's internal state */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className={cn(
        "transition-all duration-300 ease-in-out",
        "md:ml-0",
        isOpen && !isCollapsed && "md:ml-[19rem]",
        isOpen && isCollapsed && "md:ml-[7rem]"
      )}>
        {/* Top Bar */}
        <div className={cn(
          "sticky top-0 z-40 px-4 pt-4",
          !isMobile && "pr-8"
        )}>
          <TopBar />
        </div>

        {/* Main Content Area */}
        <main className={cn(
          "p-4 min-h-[calc(100vh-5rem)]",
          !isMobile && "px-8"
        )}>
          <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Right Sidebar */}
      <RightSidebar />
    </div>
  )
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <SidebarStateProvider>
      <RightSidebarProvider>
        <SidebarProvider defaultOpen={false}>
          <LayoutContent>{children}</LayoutContent>
        </SidebarProvider>
      </RightSidebarProvider>
    </SidebarStateProvider>
  )
}
