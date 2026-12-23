'use client';

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import type { DashboardUser } from '@/types/dashboard';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { recordDate } from '@/components/features/moderator/StaffRecords';

interface UserDetailDrawerProps {
  user: DashboardUser | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="py-3">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-1 break-words font-medium text-secondary"><bdi>{value}</bdi></dd>
    </div>
  );
}

export default function UserDetailDrawer({ user, open, onOpenChange }: UserDetailDrawerProps) {
  const t = useT();
  const locale = useLocale();
  if (!user) return null;

  const roles = { ADMIN: 'admin', MODERATOR: 'moderator', TUTOR: 'teacherRole', STUDENT: 'studentRole' };
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={locale === 'ar' ? 'left' : 'right'}
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
        className="dashboard-workspace w-full overflow-y-auto bg-card sm:max-w-md rtl:[&>button]:right-auto rtl:[&>button]:left-4"
      >
        <SheetHeader className="pe-6 text-start sm:text-start">
          <SheetTitle className="break-words text-secondary">{user.displayName}</SheetTitle>
          <SheetDescription>{t('dashboard.accountSettingsSubtitle')}</SheetDescription>
        </SheetHeader>
        <dl className="mt-5 divide-y border-t">
          <DetailRow label={t('dashboard.email')} value={user.email} />
          <DetailRow label={t('staff.role')} value={t(`dashboard.${roles[user.role]}`)} />
          <DetailRow label={t('staff.joined')} value={recordDate(user.createdAt, locale)} />
          {user.lastActiveAt && <DetailRow label={t('staff.last')} value={recordDate(user.lastActiveAt, locale)} />}
        </dl>
      </SheetContent>
    </Sheet>
  );
}
