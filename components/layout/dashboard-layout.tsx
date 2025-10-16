"use client"

import type { ReactNode } from "react"
import { DashboardSidebar } from "@/components/sidebar/dashboard-sidebar"
import { RightSidebarProvider } from "@/components/ui/right-sidebar"
import { RightSidebar } from "@/components/sidebar/right-sidebar"
import { TopBar } from "@/components/navigation/top-bar"
import { SidebarProvider } from "@/components/ui/sidebar"
import { SidebarStateProvider } from "@/contexts/sidebar-context"

interface DashboardLayoutProps {
  children: ReactNode
}

function LayoutContent({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 w-full flex transition-all duration-300 ease-in-out">
      <DashboardSidebar />

      <div className="flex-1 min-h-screen flex flex-col">
        {/* Top Navigation Bar */}
        <div className="sticky top-0 z-40 bg-gray-50/80 backdrop-blur supports-[backdrop-filter]:bg-gray-50/60 border-b border-gray-200">
          <div className="px-4 py-4 md:px-6">
            <TopBar />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-1 gap-4 px-4 py-4 md:px-6 md:py-6">
          <main className="flex-1 transition-all duration-300 ease-in-out">
            <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 w-full h-full">
              {children}
            </div>
          </main>

          <RightSidebar />
        </div>
      </div>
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
