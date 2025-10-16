"use client"

import { Play, Video } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface VideoPlaceholderProps {
  title?: string
  duration?: string
  className?: string
}

export function VideoPlaceholder({ title = "Video Content", duration = "0:00", className = "" }: VideoPlaceholderProps) {
  return (
    <Card className={`border-l-4 border-l-blue-500 border border-gray-200 shadow-sm ${className}`}>
      <CardContent className="p-3">
        <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative mb-2 flex items-center justify-center">
          <div className="text-center">
            <Video className="h-12 w-12 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-500 font-medium">Video Placeholder</p>
            <p className="text-xs text-gray-400">Content temporarily unavailable</p>
          </div>
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
            {duration}
          </div>
        </div>
        <h5 className="font-semibold mb-1 text-sm">{title}</h5>
      </CardContent>
    </Card>
  )
}
