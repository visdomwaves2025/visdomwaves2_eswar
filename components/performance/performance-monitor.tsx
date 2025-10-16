"use client"

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export function PerformanceMonitor() {
  const pathname = usePathname()

  useEffect(() => {
    // Track navigation performance
    const navigationStart = performance.now()
    
    const handleLoad = () => {
      const navigationEnd = performance.now()
      const navigationTime = navigationEnd - navigationStart
      
      // Log performance metrics (in development only)
      if (process.env.NODE_ENV === 'development') {
        console.log(`Navigation to ${pathname} took ${navigationTime.toFixed(2)}ms`)
        
        // Track Core Web Vitals
        if ('web-vital' in window) {
          // This would integrate with web-vitals library if installed
          console.log('Web Vitals tracking available')
        }
      }
    }

    // Use requestIdleCallback for better performance
    if ('requestIdleCallback' in window) {
      requestIdleCallback(handleLoad)
    } else {
      setTimeout(handleLoad, 0)
    }
  }, [pathname])

  return null
}

// Hook for measuring component render times
export function useRenderTime(componentName: string) {
  useEffect(() => {
    const start = performance.now()
    
    return () => {
      const end = performance.now()
      if (process.env.NODE_ENV === 'development') {
        console.log(`${componentName} render time: ${(end - start).toFixed(2)}ms`)
      }
    }
  })
}
