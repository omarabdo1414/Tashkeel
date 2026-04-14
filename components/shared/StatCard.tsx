import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  iconBgClass?: string;
  iconClass?: string;
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  iconBgClass = 'bg-green-100',
  iconClass = 'text-green-600',
}: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${iconBgClass}`}>
            <Icon className={`h-6 w-6 ${iconClass}`} />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">{label}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
