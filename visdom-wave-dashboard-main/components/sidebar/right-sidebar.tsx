"use client";

import { useRightSidebar } from "@/components/ui/right-sidebar";

export function RightSidebar() {
  const { sidebar } = useRightSidebar();

  if (!sidebar) return null;

  return (
    <div className="hidden lg:block w-64 xl:w-72 h-screen sticky top-0 pt-4 pr-4">
      <div className="h-full w-full overflow-y-auto p-2 custom-scrollbar">
        {sidebar}
      </div>
    </div>
  );
}
