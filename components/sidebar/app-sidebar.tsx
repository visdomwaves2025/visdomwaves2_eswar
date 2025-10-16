"use client"

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
  ArrowLeft,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Search,
  Home,
  Map,
  CheckCircle2,
  Target,
  Bookmark,
  FileText,
  History,
  TrendingUp,
  Compass,
  Lightbulb,
  ClipboardList,
  FileEdit,
  Gamepad2,
  Play,
  FlaskConical,
  Monitor,
  Glasses,
  Activity,
  Download,
  Tv,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { config } from "@/data/config"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { useSidebarState } from "@/contexts/sidebar-context"
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar"

const menuItems = [
  {
    title: "Home",
    url: "/user-panel",
    icon: Home,
  },
  {
    title: "Academics",
    url: "/user-panel/academics",
    icon: GraduationCap,
  },
  {
    title: "Life Skills",
    url: "/user-panel/life-skills",
    icon: Brain,
  },
  {
    title: "Health & Wellness",
    url: "/user-panel/health-wellness",
    icon: Heart,
  },
  {
    title: "Platform Supports",
    url: "/user-panel/platform-supports",
    icon: HelpCircle,
  },
  {
    title: "Special Skills",
    url: "/user-panel/special-skills",
    icon: Sparkles,
  },
  {
    title: "Sports",
    url: "/user-panel/sports",
    icon: Trophy,
  },
  {
    title: "Language Lab",
    url: "/user-panel/language-lab",
    icon: Languages,
  },
  {
    title: "Fine Arts",
    url: "/user-panel/fine-arts",
    icon: Palette,
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { isOpen, setIsOpen, isCollapsed, setIsCollapsed } = useSidebarState();
  const [activeItem, setActiveItem] = useState("home");

  // Preload routes on component mount for faster navigation
  useEffect(() => {
    const preloadRoutes = [
      '/user-panel/academics',
      '/user-panel/life-skills', 
      '/user-panel/health-wellness',
      '/user-panel/sports',
      '/user-panel/language-lab',
      '/user-panel/fine-arts'
    ];

    // Preload routes after a short delay to not block initial render
    const timer = setTimeout(() => {
      preloadRoutes.forEach(route => {
        router.prefetch(route);
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [router]);
  
  const parts = pathname?.split("/").filter(Boolean) ?? []
  // Support optional "/user-panel" prefix when detecting academics inner pages
  const acadIdx = parts.indexOf("academics")
  const isAcademicsTopic = acadIdx !== -1 && parts.length >= acadIdx + 4
  const topicBasePath = isAcademicsTopic ? `/${parts.slice(0, acadIdx + 4).join("/")}` : ""

  // Topic sections for Academics topic inner pages
  const topicSections = [
    { label: "Syllabus", slug: "syllabus" },
    { label: "Road Map", slug: "roadMap" },
    { label: "Concept Overview", slug: "conceptOverview" },
    { label: "Pre-Requisites", slug: "preRequisites" },
    { label: "Final Out Comes", slug: "finalOutcomes" },
    { label: "Terminology", slug: "terminology" },
    { label: "Definitions", slug: "definitions" },
    { label: "History", slug: "history" },
    { label: "Evolution", slug: "evolution" },
    { label: "Importance", slug: "importance" },
    { label: "Lecture", slug: "lecture" },
    { label: "Applications", slug: "applications" },
    { label: "Feature Enhancements", slug: "featureEnhancements" },
    { label: "Practice Exercises", slug: "practiceExercises" },
    { label: "Previous Question Papers", slug: "previousQuestionPapers" },
    { label: "Question Generator", slug: "questionGenerator" },
    { label: "Doubts Clarification", slug: "doubtsClrification" },
    { label: "Learning Through Gaming", slug: "learningThroughGaming" },
    { label: "2D/3D Animation", slug: "animation2D3D" },
    { label: "Assignment", slug: "assignment" },
    { label: "Experiments", slug: "experiments" },
    { label: "Simulation", slug: "simulation" },
    { label: "VR - AR", slug: "vrAr" },
    { label: "Activities", slug: "activities" },
    { label: "PDF", slug: "pdf" },
  ] as const

  // Map section slugs to lucide-react icons
  const topicIcons: Record<string, any> = {
    syllabus: BookOpen,
    roadMap: Map,
    conceptOverview: Brain,
    preRequisites: CheckCircle2,
    finalOutcomes: Target,
    terminology: Bookmark,
    definitions: FileText,
    history: History,
    evolution: TrendingUp,
    importance: Sparkles,
    lecture: Tv,
    applications: Compass,
    featureEnhancements: Lightbulb,
    practiceExercises: ClipboardList,
    previousQuestionPapers: FileEdit,
    questionGenerator: Brain,
    doubtsClrification: HelpCircle,
    learningThroughGaming: Gamepad2,
    animation2D3D: Play,
    assignment: FileEdit,
    experiments: FlaskConical,
    simulation: Monitor,
    vrAr: Glasses,
    activities: Activity,
    pdf: Download,
  }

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
    <Sidebar className="border-r border-slate-200">
      <SidebarHeader className="border-b border-slate-200 bg-slate-50/60">
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center space-x-2.5">
            <img 
              src="/logo.jpg" 
              alt="Visdom Wave Logo" 
              className="h-12 w-auto object-contain"
            />
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {/* Search Bar */}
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

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 overflow-y-auto">
          {isAcademicsTopic ? (
            <SidebarMenu>
              {topicSections.map((sec) => {
                const href = `${topicBasePath}/${sec.slug}`
                const isActive = pathname?.startsWith(href)
                const IconComponent = topicIcons[sec.slug] || BookOpen

                return (
                  <SidebarMenuItem key={sec.slug}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link
                        href={href}
                        prefetch={true}
                        onClick={() => handleItemClick(sec.label)}
                      >
                        <IconComponent className="h-4 w-4" />
                        <span>{sec.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          ) : (
            <SidebarMenu>
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = (() => {
                  if (item.title === "Home") {
                    return pathname === "/user-panel"
                  }
                  return (
                    pathname === item.url ||
                    pathname?.startsWith(item.url + "/") ||
                    pathname === `/user-panel${item.url}` ||
                    pathname?.startsWith(`/user-panel${item.url}/`)
                  )
                })();

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link
                        href={item.url}
                        prefetch={true}
                        onClick={() => handleItemClick(item.title)}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          )}
        </nav>
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-200">
        {/* Profile Section */}
        <div className="border-b border-slate-200 bg-slate-50/30 p-3">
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
        </div>

        {/* Logout Button */}
        <div className="p-3">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-md text-left transition-all duration-200 group text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <LogOut className="h-4 w-4 text-red-500 group-hover:text-red-600" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
