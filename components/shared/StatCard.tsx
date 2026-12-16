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
  iconBgClass = 'bg-primary/10',
  iconClass = 'text-primary',
}: StatCardProps) {
  return (
    <Card className="min-w-0 overflow-hidden border-border/70 shadow-sm">
      <CardContent className="flex min-w-0 items-center gap-4 p-5 sm:p-6">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBgClass}`}>
            <Icon className={`h-5 w-5 ${iconClass}`} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-muted-foreground">{label}</p>
            <p className="mt-1 break-words text-2xl font-semibold tracking-tight text-foreground">{value}</p>
          </div>
      </CardContent>
    </Card>
  );
}
