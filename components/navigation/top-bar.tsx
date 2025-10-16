"use client"

import { useRightSidebar } from "@/components/ui/right-sidebar"
import { Search, Bell, X, LayoutDashboard, SearchCode, Calendar, Network, PanelLeftIcon } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { useSidebarState } from "@/contexts/sidebar-context"
import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"

// Mock notifications data
const notifications = [
  { id: 1, text: 'New assignment posted for Mathematics', time: '2 hours ago', read: false },
  { id: 2, text: 'Your submission has been graded', time: '1 day ago', read: false },
  { id: 3, text: 'Upcoming deadline: Science project due tomorrow', time: '2 days ago', read: true },
]

export function TopBar() {
  const pathname = usePathname()
  const router = useRouter()
  const { open, isMobile } = useSidebar()
  const { isOpen: dashboardSidebarOpen, setIsOpen: setDashboardSidebarOpen } = useSidebarState()
  const { sidebar: rightSidebar } = useRightSidebar()
  const [searchQuery, setSearchQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showSearchDropdown, setShowSearchDropdown] = useState(false)
  const [activeFeature, setActiveFeature] = useState<string | null>(null)
  const [unreadCount, setUnreadCount] = useState(notifications.filter(n => !n.read).length)
  const notificationsRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false)
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Handle search submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // In a real app, you would navigate to search results or trigger a search
      console.log('Searching for:', searchQuery)
      // Example: router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
      setShowSearchDropdown(true)
    }
  }

  // Handle feature click
  const handleFeatureClick = (feature: string) => {
    setActiveFeature(feature)
    // Navigate to the respective feature page
    const path = `/dashboard/${feature.toLowerCase().replace(' ', '-')}`
    router.push(path)
  }

  // Prefetch routes on hover
  const handleFeatureHover = (feature: string) => {
    const path = `/dashboard/${feature.toLowerCase().replace(' ', '-')}`
    router.prefetch(path)
  }

  // Mark notifications as read when dropdown is opened
  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications)
    if (!showNotifications) {
      // Mark all as read when opening the dropdown
      setUnreadCount(0)
    }
  }

  // Close notifications when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Calculate the right offset based on right sidebar state
  const getRightOffset = () => {
    if (isMobile) return '0'
    return rightSidebar ? 'calc(var(--right-sidebar-width, 16rem) + 1rem)' : '0'
  }

  return (
    <header
      className={cn(
        "h-14 md:h-16 bg-[#D6F0FF] rounded-xl shadow-sm flex items-center px-3 md:px-6 border w-full transition-all duration-200"
      )}
    >
      {/* Sidebar Toggle Button */}
      <div className="mr-2">
        <Button
          variant="ghost"
          size="icon"
          className="size-7"
          onClick={() => {
            setDashboardSidebarOpen(!dashboardSidebarOpen)
          }}
        >
          <PanelLeftIcon className="h-4 w-4" />
          <span className="sr-only">Toggle Sidebar</span>
        </Button>
      </div>
      
      {/* Navigation Links */}
      <div className="flex-1 min-w-0 flex items-center gap-3 lg:gap-4 overflow-hidden">
        <Link href="/dashboard" prefetch={true}>
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "flex items-center gap-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200",
              pathname === "/dashboard"
                ? "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                : ""
            )}
            aria-current={pathname === "/dashboard" ? "page" : undefined}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span className="hidden xl:inline">Dashboard</span>
          </Button>
        </Link>

        <div className="relative group" ref={searchRef}>
          <button
            onClick={() => handleFeatureClick('universal-search')}
            onMouseEnter={() => handleFeatureHover('universal-search')}
            className={cn(
              "flex items-center gap-2 text-sm relative px-3 py-2 rounded-md transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              pathname?.startsWith('/dashboard/universal-search')
                ? "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" 
                : "text-gray-600"
            )}
          >
            <SearchCode className="h-4 w-4" />
            <span className="hidden lg:inline">Universal Search</span>
          </button>
        </div>

        <div className="relative group">
          <button
            onClick={() => handleFeatureClick('dynamic-timetable')}
            onMouseEnter={() => handleFeatureHover('dynamic-timetable')}
            className={cn(
              "flex items-center gap-2 text-sm relative px-3 py-2 rounded-md transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              pathname?.startsWith('/dashboard/dynamic-timetable')
                ? "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" 
                : "text-gray-600"
            )}
          >
            <Calendar className="h-4 w-4" />
            <span className="hidden lg:inline">Dynamic Timetable</span>
          </button>
        </div>

        <div className="relative group">
          <button
            onClick={() => handleFeatureClick('learning-network')}
            onMouseEnter={() => handleFeatureHover('learning-network')}
            className={cn(
              "flex items-center gap-2 text-sm relative px-3 py-2 rounded-md transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              pathname?.startsWith('/dashboard/learning-network')
                ? "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" 
                : "text-gray-600"
            )}
          >
            <Network className="h-4 w-4" />
            <span className="hidden lg:inline">Learning Network</span>
          </button>
        </div>
      </div>

      {/* Search and Notifications */}
      <div className="flex items-center gap-3 lg:gap-4 flex-shrink-0">
        <div
          className={cn(
            "hidden lg:flex relative",
            open ? "lg:w-[150px] xl:w-[340px]" : "lg:w-[260px] xl:w-[340px]"
          )}
          ref={searchRef}
        >
          <form onSubmit={handleSearch} className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            <Input 
              placeholder="Search courses, topics..." 
              className="pl-10 w-full bg-gray-50 border-0 focus-visible:ring-1 focus-visible:ring-sidebar-accent/30 pr-8 transition-all"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setShowSearchDropdown(!!e.target.value.trim())
              }}
              onFocus={() => searchQuery.trim() && setShowSearchDropdown(true)}
              aria-label="Search"
              aria-expanded={showSearchDropdown}
              aria-haspopup="listbox"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setShowSearchDropdown(false)
                }}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </form>
          
          {/* Search Dropdown */}
          {showSearchDropdown && searchQuery.trim() && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-md shadow-lg z-50 border border-gray-200 overflow-hidden">
              <div className="p-2 border-b border-gray-100 bg-gray-50">
                <h3 className="text-sm font-medium text-gray-700">Search Results</h3>
              </div>
              <div className="max-h-60 overflow-y-auto">
                {searchQuery.trim() ? (
                  <div className="divide-y divide-gray-100">
                    <div className="p-3 hover:bg-gray-50 cursor-pointer">
                      <p className="text-sm text-gray-800">Search for "{searchQuery}" in courses</p>
                      <p className="text-xs text-gray-500 mt-1">Press Enter to search all courses</p>
                    </div>
                    <div className="p-3 hover:bg-gray-50 cursor-pointer">
                      <p className="text-sm text-gray-800">Find resources about "{searchQuery}"</p>
                      <p className="text-xs text-gray-500 mt-1">Search learning materials</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 text-center text-sm text-gray-500">
                    Type to search courses and resources
                  </div>
                )}
              </div>
              <div className="p-2 border-t border-gray-100 bg-gray-50 text-right">
                <button 
                  onClick={() => setShowSearchDropdown(false)}
                  className="text-xs text-gray-500 hover:text-gray-700"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={notificationsRef}>
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn(
              "relative hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              showNotifications ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""
            )}
            onClick={handleNotificationClick}
            aria-label="Notifications"
            aria-expanded={showNotifications}
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </Button>
          
          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg overflow-hidden z-50 border border-gray-200">
              <div className="p-3 border-b border-gray-100 bg-gray-50">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium text-gray-900">Notifications</h3>
                  <button 
                    onClick={() => setShowNotifications(false)}
                    className="text-gray-400 hover:text-gray-500"
                    aria-label="Close notifications"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.length > 0 ? (
                  <div className="divide-y divide-gray-100">
                    {notifications.map((notification) => (
                      <div 
                        key={notification.id} 
                        className={cn(
                          "p-3 hover:bg-gray-50 transition-colors",
                          !notification.read ? "bg-sidebar-accent/20" : ""
                        )}
                      >
                        <p className="text-sm text-gray-800">{notification.text}</p>
                        <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-sm text-gray-500">
                    No new notifications
                  </div>
                )}
              </div>
              <div className="p-2 border-t border-gray-100 bg-gray-50 text-center">
                <button 
                  onClick={() => {
                    // Handle view all notifications
                    setShowNotifications(false)
                    // router.push('/notifications')
                  }}
                  className="text-sm text-sidebar-accent hover:text-sidebar-accent font-medium"
                >
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
