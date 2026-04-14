import { ReactNode } from 'react';

interface DashboardShellProps {
  sidebar: ReactNode;
  header: ReactNode;
  children: ReactNode;
  backgroundClass: string;
}

export default function DashboardShell({ sidebar, header, children, backgroundClass }: DashboardShellProps) {
  return (
    <div className={`min-h-screen flex ${backgroundClass}`}>
      {sidebar}
      <div className="ml-64 flex-1 overflow-auto">
        {header}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
