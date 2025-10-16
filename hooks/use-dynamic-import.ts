"use client"

import { useState, useEffect } from 'react'

export function useDynamicImport<T>(importFunc: () => Promise<{ default: T }>) {
  const [component, setComponent] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let isMounted = true

    importFunc()
      .then((module) => {
        if (isMounted) {
          setComponent(module.default)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err)
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  return { component, loading, error }
}
