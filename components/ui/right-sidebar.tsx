"use client";

import React, { createContext, useContext, useState } from "react";

interface RightSidebarContextType {
  sidebar: React.ReactNode;
  setSidebar: (node: React.ReactNode) => void;
  clearSidebar: () => void;
}

const RightSidebarContext = createContext<RightSidebarContextType | undefined>(undefined);

export function RightSidebarProvider({ children }: { children: React.ReactNode }) {
  const [sidebar, setSidebarState] = useState<React.ReactNode>(null);

  const setSidebar = (node: React.ReactNode) => setSidebarState(node);
  const clearSidebar = () => setSidebarState(null);

  return (
    <RightSidebarContext.Provider value={{ sidebar, setSidebar, clearSidebar }}>
      {children}
    </RightSidebarContext.Provider>
  );
}

export function useRightSidebar() {
  const ctx = useContext(RightSidebarContext);
  if (!ctx) {
    throw new Error("useRightSidebar must be used within RightSidebarProvider");
  }
  return ctx;
}
