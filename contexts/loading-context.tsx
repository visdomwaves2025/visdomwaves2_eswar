"use client"

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { usePathname } from 'next/navigation';

interface LoadingContextType {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  isRouteChanging: boolean;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isRouteChanging, setIsRouteChanging] = useState(false);
  const pathname = usePathname();

  // Memoize the setIsLoading callback to prevent unnecessary re-renders
  const memoizedSetIsLoading = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  // Auto-set loading state on route changes with optimized timing
  useEffect(() => {
    setIsRouteChanging(true);
    setIsLoading(true);
    
    // Use requestAnimationFrame for better performance
    const rafId = requestAnimationFrame(() => {
      const timer = setTimeout(() => {
        setIsLoading(false);
        setIsRouteChanging(false);
      }, 50); // Reduced delay for faster perceived performance
      
      return () => clearTimeout(timer);
    });

    return () => {
      cancelAnimationFrame(rafId);
      setIsRouteChanging(false);
    };
  }, [pathname]);

  // Memoize the context value to prevent unnecessary re-renders
  const contextValue = useMemo(() => ({
    isLoading,
    setIsLoading: memoizedSetIsLoading,
    isRouteChanging,
  }), [isLoading, memoizedSetIsLoading, isRouteChanging]);

  return (
    <LoadingContext.Provider value={contextValue}>
      {children}
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const context = useContext(LoadingContext);
  if (context === undefined) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
}
