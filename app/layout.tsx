import "./globals.css"
import type { Metadata } from "next"
import { SidebarStateProvider } from "@/contexts/sidebar-context"
import { RightSidebarProvider } from "@/components/ui/right-sidebar"
import { LoadingProvider } from "@/contexts/loading-context"
import { RoutePrefetch } from "@/components/performance/route-prefetch"
import { PerformanceMonitor } from "@/components/performance/performance-monitor"

export const metadata: Metadata = {
  title: "Visdom waves - Revolutionizing Education with AI",
  description:
    "AI-powered education platform with personalized learning experiences, live classes, and comprehensive study materials.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <LoadingProvider>
          <SidebarStateProvider>
            <RightSidebarProvider>
              {children}
              <RoutePrefetch />
              <PerformanceMonitor />
            </RightSidebarProvider>
          </SidebarStateProvider>
        </LoadingProvider>
      </body>
    </html>
  )
}