"use client"

import type { ReactNode } from "react"
import { AppSidebar } from "@/components/sidebar/app-sidebar"
import { TopBar } from "@/components/navigation/top-bar"
import { SidebarProvider } from "@/components/ui/sidebar"
import { useLoading } from "@/contexts/loading-context"
import { PageLoadingSpinner } from "@/components/ui/loading-spinner"
import { RightSidebar } from "@/components/sidebar/right-sidebar"
import { useSidebarState } from "@/contexts/sidebar-context"
import { useIsMobile } from "@/hooks/use-mobile"

interface UserPanelLayoutProps {
  children: ReactNode
}

function LayoutContent({ children }: { children: ReactNode }) {
  const { isLoading } = useLoading()
  const { isOpen, setIsOpen, isCollapsed } = useSidebarState()
  const isMobile = useIsMobile()

  const sidebarOffset = !isMobile && isOpen ? (isCollapsed ? 112 : 304) : 0
  const contentStyle = !isMobile
    ? {
        marginLeft: `${sidebarOffset}px`,
        width: `calc(100% - ${sidebarOffset}px)`,
        transition: "margin-left 300ms ease-in-out, width 300ms ease-in-out",
      }
    : {
        width: "100%",
      }

  return (
    <SidebarProvider
      open={isOpen}
      onOpenChange={setIsOpen}
      defaultOpen={isOpen}
    >
      <div className="min-h-screen bg-gray-50 w-full flex transition-all duration-300 ease-in-out">
        <AppSidebar />

        <div
          className="flex-1 min-h-screen flex flex-col"
          style={contentStyle}
        >
          <div className="sticky top-0 z-40 bg-gray-50/80 backdrop-blur supports-[backdrop-filter]:bg-gray-50/60 border-b border-gray-200">
            <div className="pl-4 pr-4 py-4 md:pl-0 md:pr-6">
              <TopBar />
            </div>
          </div>

          <div className="flex flex-1 gap-4 pl-4 pr-4 py-4 md:pl-0 md:pr-6 md:py-6">
            <main className="flex-1 transition-all duration-300 ease-in-out">
              <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 w-full min-h-[calc(100vh-8rem)]">
                {isLoading ? <PageLoadingSpinner /> : children}
              </div>
            </main>

            <RightSidebar />
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}

export default function UserPanelLayout({ children }: UserPanelLayoutProps) {
  return <LayoutContent>{children}</LayoutContent>
}
