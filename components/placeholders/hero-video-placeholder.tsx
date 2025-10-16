"use client"

import { Play, Video } from "lucide-react"

interface HeroVideoPlaceholderProps {
  className?: string
}

export function HeroVideoPlaceholder({ className = "" }: HeroVideoPlaceholderProps) {
  return (
    <div className={`relative w-full h-full min-h-[200px] xs:min-h-[240px] sm:min-h-[280px] md:min-h-[320px] lg:min-h-[420px] overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 shadow-2xl ${className}`}>
      <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <Video className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 mx-auto mb-4 text-white/70" />
          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2">Video Placeholder</h3>
          <p className="text-sm sm:text-base text-white/80">Content temporarily unavailable</p>
        </div>
        
        {/* Decorative Play Button */}
        <div className="absolute inset-0 flex items-center justify-center cursor-not-allowed">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 sm:p-4 md:p-6 opacity-50">
            <Play className="w-6 h-6 sm:w-8 sm:h-8 md:w-12 md:h-12 text-white ml-1" fill="currentColor" />
          </div>
        </div>
        
        <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
      </div>
    </div>
  )
}
