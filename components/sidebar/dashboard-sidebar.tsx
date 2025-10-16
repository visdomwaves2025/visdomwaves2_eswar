"use client"

import * as React from "react"
import { useState } from 'react';
import {
  BookOpen,
  Brain,
  Heart,
  HelpCircle,
  Sparkles,
  Trophy,
  Languages,
  Palette,
  User,
  LogOut,
  GraduationCap,
  Database,
  Home,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { config } from "@/data/config"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { useSidebarState } from "@/contexts/sidebar-context"

type MenuItem = {
  title: string;
  url: string;
  icon?: React.ComponentType<{ className?: string }>;
  comingSoon?: boolean;
};

const menuItems: MenuItem[] = [
  {
    title: "Home",
    url: "/user-panel",
    icon: Home,
  },
  {
    title: "Knowledge Bank",
    url: "/dashboard/knowledge-bank",
    icon: Database,
  },
  {
    title: "Academics",
    url: "/dashboard/academics",
    icon: BookOpen,
  },
  {
    title: "Special Skills",
    url: "/dashboard/special-skills",
    icon: Sparkles,
  }
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { isOpen, setIsOpen, isCollapsed, setIsCollapsed } = useSidebarState();
  const [activeItem, setActiveItem] = useState("home");

  // State is now managed by SidebarStateProvider

  const toggleSidebar = () => setIsOpen(!isOpen);
  const toggleCollapse = () => setIsCollapsed(!isCollapsed);

  const handleItemClick = (itemTitle: string) => {
    setActiveItem(itemTitle.toLowerCase().replace(/\s+/g, '-'));
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  const handleLogout = () => {
    handleItemClick("logout");
    router.push("/signin");
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed top-20 left-0 right-0 bottom-0 bg-black/50 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300" 
          onClick={toggleSidebar} 
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "h-full bg-white border-r border-slate-200 transition-all duration-300 ease-in-out flex flex-col shadow-xl md:shadow-none",
          // Mobile: fixed positioning with overlay behavior, positioned below top bar
          "md:relative md:translate-x-0",
          "fixed top-20 left-0 z-40 md:z-30 md:top-0 h-[calc(100vh-80px)] md:h-full",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
          // Hide sidebar completely when closed on desktop
          !isOpen && "md:w-0 md:border-0",
          isCollapsed ? "w-20 md:w-28" : "w-[19rem]"
        )}
      >
        {/* Header with logo and collapse button */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 bg-slate-50/60">
          {!isCollapsed && (
            <Link href="/" className="flex items-center space-x-2.5">
              <img 
                src="/logo.jpg" 
                alt="Visdom Wave Logo" 
                className="h-12 w-auto object-contain"
              />
            </Link>
          )}

          {isCollapsed && (
            <div className="flex justify-center w-full">
              <Link href="/">
                <img 
                  src="/logo.jpg" 
                  alt="Visdom Wave Logo" 
                  className="h-9 w-auto object-contain"
                />
              </Link>
            </div>
          )}

          {/* Desktop collapse button */}
          <button
            onClick={toggleCollapse}
            className="hidden md:flex p-1.5 rounded-md hover:bg-slate-100 transition-all duration-200"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4 text-slate-500" />
            ) : (
              <ChevronLeft className="h-4 w-4 text-slate-500" />
            )}
          </button>
        </div>

        {/* Search Bar */}
        {!isCollapsed && (
          <div className="px-4 py-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 overflow-y-auto">
          <ul className="space-y-0.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.url;

              return (
                <li key={item.title}>
                  <Link
                    href={item.url}
                    onClick={() => handleItemClick(item.title)}
                    className={`
                      w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-md text-left transition-all duration-200 group
                      ${isActive
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }
                      ${isCollapsed ? "justify-center px-2" : ""}
                    `}
                    title={isCollapsed ? item.title : undefined}
                  >
                    <div className="flex items-center justify-center min-w-[24px]">
                      {Icon && (
                        <Icon
                          className={`
                            h-4.5 w-4.5 flex-shrink-0 transition-all duration-200
                            ${isActive 
                              ? "text-blue-600 scale-110" 
                              : "text-slate-500 group-hover:text-slate-700 group-hover:scale-105"
                            }
                          `}
                        />
                      )}
                    </div>
                    
                    {!isCollapsed && (
                      <span className={`text-sm ${isActive ? "font-medium" : "font-normal"}`}>
                        {item.title}
                      </span>
                    )}

                    {/* Tooltip for collapsed state */}
                    {isCollapsed && (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                        {item.title}
                        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 bg-slate-800 rotate-45" />
                      </div>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom section with profile and logout */}
        <div className="mt-auto border-t border-slate-200">
          {/* Profile Section */}
          <div className={`border-b border-slate-200 bg-slate-50/30 ${isCollapsed ? 'py-3 px-2' : 'p-3'}`}>
            {!isCollapsed ? (
              <Link 
                href="/user-panel/my-account"
                className="flex items-center px-3 py-2 rounded-md bg-white hover:bg-slate-50 transition-colors duration-200"
              >
                <Avatar className="w-8 h-8">
                  <AvatarImage src={config.student.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{config.student.name?.substring(0, 2).toUpperCase() || "AS"}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0 ml-2.5">
                  <p className="text-sm font-medium text-slate-800 truncate">{config.student.name}</p>
                  <p className="text-xs text-slate-500 truncate">{config.student.class}</p>
                </div>
                <div className="w-2 h-2 bg-green-500 rounded-full ml-2" title="Online" />
              </Link>
            ) : (
              <div className="flex justify-center">
                <Link href="/user-panel/my-account">
                  <div className="relative">
                    <Avatar className="w-9 h-9">
                      <AvatarImage src={config.student.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{config.student.name?.substring(0, 2).toUpperCase() || "AS"}</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  </div>
                </Link>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <div className="p-3">
            <button
              onClick={handleLogout}
              className={`
                w-full flex items-center rounded-md text-left transition-all duration-200 group
                text-red-600 hover:bg-red-50 hover:text-red-700
                ${isCollapsed ? "justify-center p-2.5" : "space-x-2.5 px-3 py-2.5"}
              `}
              title={isCollapsed ? "Logout" : undefined}
            >
              <div className="flex items-center justify-center min-w-[24px]">
                <LogOut className="h-4.5 w-4.5 flex-shrink-0 text-red-500 group-hover:text-red-600" />
              </div>
              
              {!isCollapsed && (
                <span className="text-sm">Logout</span>
              )}
              
              {/* Tooltip for collapsed state */}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                  Logout
                  <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 bg-slate-800 rotate-45" />
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
