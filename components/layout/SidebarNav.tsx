import { ReactNode } from 'react';
import Link from 'next/link';
import { Code } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NavItem } from '@/types/common';

interface SidebarNavProps {
  accent: 'green' | 'orange';
  activeTab: string;
  items: NavItem[];
  onTabChange: (tab: string) => void;
  profile: ReactNode;
  onSignOut: () => void;
  onSettings: () => void;
}

const accentStyles = {
  green: {
    border: 'border-green-100',
    active: 'bg-green-100 text-green-700 border-r-2 border-green-600',
    hover: 'hover:text-green-600',
  },
  orange: {
    border: 'border-orange-100',
    active: 'bg-orange-100 text-orange-700 border-r-2 border-orange-600',
    hover: 'hover:text-orange-600',
  },
};

export default function SidebarNav({
  accent,
  activeTab,
  items,
  onTabChange,
  profile,
  onSignOut,
  onSettings,
}: SidebarNavProps) {
  const styles = accentStyles[accent];

  return (
    <div className={`fixed left-0 top-0 z-40 h-full w-64 overflow-y-auto border-r bg-white shadow-lg ${styles.border}`}>
      <div className="p-6">
        <Link href="/" className="mb-8 flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-green-700">
            <Code className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900">EDS</span>
        </Link>

        <div className="mb-8">{profile}</div>

        <nav className="mb-8 space-y-2">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full rounded-lg px-4 py-3 text-left transition-colors flex items-center space-x-3 ${
                activeTab === item.id ? styles.active : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className={`absolute bottom-0 left-0 right-0 border-t bg-white p-6 ${styles.border}`}>
        <div className="space-y-2">
          <Button variant="ghost" size="sm" className={`w-full justify-start ${styles.hover}`} onClick={onSettings}>
            Settings
          </Button>
          <Button variant="ghost" size="sm" className="w-full justify-start hover:text-red-600" onClick={onSignOut}>
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
