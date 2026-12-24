import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export default function DashboardProfile({
  displayName,
  roleLabel,
  initials,
  compact = false,
}: {
  displayName: string;
  roleLabel: string;
  initials: string;
  compact?: boolean;
}) {
  return (
    <div className="flex min-w-0 items-center gap-2.5" title={displayName}>
      <Avatar className={compact ? 'size-8 shrink-0' : 'size-10 shrink-0'} aria-hidden="true">
        <AvatarFallback className="bg-beige/70 text-xs font-semibold text-secondary" dir="auto">
          {initials || displayName.slice(0, 1).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div className={cn('min-w-0 group-data-[collapsed=true]/sidebar:sr-only', compact && 'sr-only sm:not-sr-only sm:max-w-40')}>
        <p className="truncate text-sm font-semibold text-secondary"><bdi>{displayName}</bdi></p>
        {!compact ? <p className="truncate text-xs text-muted-foreground">{roleLabel}</p> : null}
      </div>
    </div>
  );
}
