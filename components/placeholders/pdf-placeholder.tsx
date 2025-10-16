"use client"

import { FileText, Download } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface PDFPlaceholderProps {
  title?: string
  pages?: string
  className?: string
}

export function PDFPlaceholder({ title = "PDF Document", pages = "0 pages", className = "" }: PDFPlaceholderProps) {
  return (
    <Card className={`border-l-4 border-l-indigo-500 border border-gray-200 shadow-sm ${className}`}>
      <CardContent className="p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <FileText className="h-6 w-6 text-gray-400" />
            </div>
            <div>
              <h5 className="font-semibold text-sm">{title}</h5>
              <p className="text-xs text-gray-600">{pages}</p>
              <p className="text-xs text-gray-400">Content temporarily unavailable</p>
            </div>
          </div>
          <Button size="sm" variant="outline" disabled>
            <FileText className="h-4 w-4 mr-1" />
            Download
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
