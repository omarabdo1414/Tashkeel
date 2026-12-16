import { Avatar, AvatarFallback } from '@/components/ui/avatar';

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
    <div className="flex min-w-0 items-center gap-2.5">
      <Avatar className={compact ? 'h-9 w-9 shrink-0' : 'h-10 w-10 shrink-0'}>
        <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
          {initials || displayName.slice(0, 1).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className={`truncate text-sm font-semibold text-foreground ${compact ? 'max-w-24 sm:max-w-40' : ''}`}>{displayName}</p>
        {!compact ? <p className="truncate text-xs text-muted-foreground">{roleLabel}</p> : null}
      </div>
    </div>
  );
}
