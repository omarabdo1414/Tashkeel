'use client';

import { ReactNode, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface DashboardShellProps {
  sidebar: ReactNode;
  header: ReactNode;
  children: ReactNode;
  backgroundClass: string;
}

export default function DashboardShell({ sidebar, header, children, backgroundClass }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={`min-h-screen ${backgroundClass}`}>
      <div
        className={`fixed inset-0 z-50 lg:pointer-events-auto lg:inset-auto lg:left-0 lg:top-0 lg:z-40 ${
          sidebarOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <button
          type="button"
          aria-label="Close sidebar"
          className={`absolute inset-0 bg-slate-950/35 transition-opacity lg:hidden ${
            sidebarOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setSidebarOpen(false)}
        />
        <div
          className={`relative h-full w-64 bg-white shadow-2xl transition-transform duration-200 lg:translate-x-0 lg:shadow-none ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <button
            type="button"
            aria-label="Close sidebar"
            className="absolute right-3 top-3 z-[60] rounded-lg bg-white p-2 text-gray-600 shadow-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
          {sidebar}
        </div>
      </div>

      <div className="flex min-h-screen flex-1 flex-col overflow-auto lg:ml-64">
        <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-black/5 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
          <button
            type="button"
            aria-label="Open sidebar"
            aria-expanded={sidebarOpen}
            className="rounded-lg border border-gray-200 bg-white p-2 text-gray-700 shadow-sm"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm font-semibold text-gray-800">Menu</span>
        </div>
        {header}
        <div className="p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
