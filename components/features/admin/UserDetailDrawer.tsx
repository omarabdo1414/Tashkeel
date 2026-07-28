'use client';

import { Mail, ShieldCheck, UserRound } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import type { DashboardUser } from '@/lib/dashboard/service';

interface UserDetailDrawerProps {
  user: DashboardUser | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className={'border-b py-3 last:border-b-0'}>
      <dt className={'text-xs font-medium uppercase tracking-wide text-muted-foreground'}>{label}</dt>
      <dd className={'mt-1 text-sm font-medium text-foreground'}>{value}</dd>
    </div>
  );
}

export default function UserDetailDrawer({ user, open, onOpenChange }: UserDetailDrawerProps) {
  if (!user) {
    return null;
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side={'right'} className={'w-full overflow-y-auto sm:max-w-md'}>
        <SheetHeader>
          <SheetTitle>{user.displayName}</SheetTitle>
          <SheetDescription>Safe account information for this application user.</SheetDescription>
        </SheetHeader>
        <dl className={'mt-6'}>
          <DetailRow label={'Email'} value={user.email} />
          <DetailRow label={'Role'} value={user.role.replace('_', ' ')} />
          <DetailRow label={'Account status'} value={user.status.replace('_', ' ')} />
          <DetailRow label={'Confirmation'} value={user.confirmed ? 'Confirmed' : 'Pending confirmation'} />
          <DetailRow label={'Access'} value={user.blocked ? 'Blocked' : 'Allowed'} />
          <DetailRow label={'Joined'} value={new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(user.createdAt))} />
          {user.lastActiveAt ? (
            <DetailRow
              label={'Last active'}
              value={new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(user.lastActiveAt))}
            />
          ) : null}
        </dl>
        <div className={'mt-8 space-y-3 rounded-lg border bg-slate-50 p-4 text-sm text-muted-foreground'}>
          <p className={'flex items-center gap-2'}><UserRound className={'h-4 w-4'} aria-hidden={'true'} />Profile data is limited to operational fields.</p>
          <p className={'flex items-center gap-2'}><Mail className={'h-4 w-4'} aria-hidden={'true'} />Contact details are shown only for administration.</p>
          <p className={'flex items-center gap-2'}><ShieldCheck className={'h-4 w-4'} aria-hidden={'true'} />Sensitive credentials are never displayed here.</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
