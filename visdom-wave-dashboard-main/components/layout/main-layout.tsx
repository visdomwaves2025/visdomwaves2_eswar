"use client"

import type React from "react"
import { AppSidebar } from "@/components/sidebar/app-sidebar"
import { RightSidebarProvider } from "@/components/ui/right-sidebar"
import { TopBar } from "@/components/navigation/top-bar"
import { SidebarInset, SidebarProvider, useSidebar } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import { SidebarStateProvider, useSidebarState } from "@/contexts/sidebar-context"
import { LoadingProvider, useLoading } from "@/contexts/loading-context"
import { PageLoadingSpinner } from "@/components/ui/loading-spinner"
import { useIsMobile } from "@/hooks/use-mobile"

interface MainLayoutProps {
  children: React.ReactNode
}

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { isLoading } = useLoading()
  
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen bg-gray-50 flex w-full">
        {/* Sidebar */}
        <AppSidebar />
        
        {/* Main Content */}
        <SidebarInset className="flex-1">
          {/* Top Bar */}
          <div className="sticky top-0 z-40 p-4">
            <TopBar />
          </div>

          {/* Main Content Area */}
          <main className="p-4">
            <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 w-full min-h-[calc(100vh-8rem)]">
              {isLoading ? <PageLoadingSpinner /> : children}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <LoadingProvider>
      <SidebarStateProvider>
        <RightSidebarProvider>
          <LayoutContent>{children}</LayoutContent>
        </RightSidebarProvider>
      </SidebarStateProvider>
    </LoadingProvider>
  )
}
