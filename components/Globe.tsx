"use client"

import { cn } from "@/lib/utils"

export interface GlobeProps {
  className?: string
}

export function Globe({
  className,
}: GlobeProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 mx-auto aspect-[1/1] w-full max-w-[600px] flex items-center justify-center",
        className,
      )}
    >
      <div className="w-60 h-60 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-6xl shadow-2xl animate-pulse">
        🌍
      </div>
    </div>
  )
}
