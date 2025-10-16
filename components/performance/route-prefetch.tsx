"use client"

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface RoutePrefetchProps {
  routes?: string[]
}

const DEFAULT_ROUTES = [
  '/dashboard',
  '/dashboard/universal-search',
  '/dashboard/dynamic-timetable',
  '/dashboard/learning-network',
  '/dashboard/knowledge-bank',
  '/dashboard/academics',
  '/dashboard/special-skills',
  '/user-panel',
]

export function RoutePrefetch({ routes = DEFAULT_ROUTES }: RoutePrefetchProps) {
  const router = useRouter()

  useEffect(() => {
    // Prefetch routes after initial load
    const prefetchRoutes = () => {
      routes.forEach((route) => {
        router.prefetch(route)
      })
    }

    // Delay prefetching to not interfere with initial page load
    const timer = setTimeout(prefetchRoutes, 1000)
    
    return () => clearTimeout(timer)
  }, [router, routes])

  return null
}
