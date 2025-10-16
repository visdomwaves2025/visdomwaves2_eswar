"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number
}

function Progress({
  className,
  value = 0,
  ...props
}: ProgressProps) {
  const safeValue = Math.min(Math.max(value || 0, 0), 100)
  
  return (
    <div
      className={cn(
        "bg-gray-200 relative h-2 w-full overflow-hidden rounded-full",
        className
      )}
      {...props}
    >
      <div
        className="bg-blue-500 h-full transition-all duration-300 ease-in-out rounded-full"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  )
}

export { Progress }
