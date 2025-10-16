"use client"

import { Suspense, lazy } from 'react'
import { MainLayout } from './main-layout'
import { PageLoadingSpinner } from '@/components/ui/loading-spinner'

interface OptimizedPageProps {
  children: React.ReactNode
  title?: string
  description?: string
}

export function OptimizedPage({ children, title, description }: OptimizedPageProps) {
  return (
    <MainLayout>
      <Suspense fallback={<PageLoadingSpinner />}>
        {title && (
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            {description && (
              <p className="text-gray-600 mt-1">{description}</p>
            )}
          </div>
        )}
        {children}
      </Suspense>
    </MainLayout>
  )
}

// Higher-order component for lazy loading sections
export function withLazyLoading<T extends object>(
  importFunc: () => Promise<{ default: React.ComponentType<T> }>,
  fallback?: React.ReactNode
) {
  const LazyComponent = lazy(importFunc)
  
  return function LazyWrapper(props: T) {
    return (
      <Suspense fallback={fallback || <PageLoadingSpinner />}>
        <LazyComponent {...props} />
      </Suspense>
    )
  }
}
