'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

const DashboardSidebarContext = createContext({
  collapsed: false,
  toggle: () => {},
});

export function DashboardSidebarProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <DashboardSidebarContext.Provider value={{ collapsed, toggle: () => setCollapsed((value) => !value) }}>
      {children}
    </DashboardSidebarContext.Provider>
  );
}

export function useDashboardSidebar() {
  return useContext(DashboardSidebarContext);
}
