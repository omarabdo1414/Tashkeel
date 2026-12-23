'use client';

import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, Eye, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AlertDialog, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogFooter } from '@/components/ui/alert-dialog';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import StaffRecords, { recordDate } from '@/components/features/moderator/StaffRecords';
import UserDetailDrawer from '@/components/features/admin/UserDetailDrawer';
import type { ApplicationRole, DashboardUser, ListUsersQuery, PaginatedResult } from '@/types/dashboard';

interface UserManagementTableProps {
  result: PaginatedResult<DashboardUser>;
  query: ListUsersQuery;
  onChangeUserRole: (id: string, role: ApplicationRole) => Promise<void>;
}

interface PendingRoleChange {
  user: DashboardUser;
  role: ApplicationRole;
}

export default function UserManagementTable({
  result,
  query,
  onChangeUserRole,
}: UserManagementTableProps) {
  const t = useT();
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const roleLabels: Record<ApplicationRole, string> = {
    ADMIN: t('dashboard.admin'),
    MODERATOR: t('dashboard.moderator'),
    STUDENT: t('dashboard.studentRole'),
    TUTOR: t('dashboard.teacherRole'),
  };
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedUser, setSelectedUser] = useState<DashboardUser | null>(null);
  const [pendingRole, setPendingRole] = useState<PendingRoleChange | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateQuery(next: Record<string, string | undefined>) {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(next).forEach(([key, value]) => {
      if (!value || value === 'ALL') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    router.push(params.size > 0 ? `${pathname}?${params.toString()}` : pathname);
  }

  async function confirmRoleChange() {
    if (!pendingRole) return;

    setIsSubmitting(true);
    try {
      await onChangeUserRole(pendingRole.user.id, pendingRole.role);
      toast.success(t('staff.saved'));
      setPendingRole(null);
      router.refresh();
    } catch {
      toast.error(t('staff.failed'));
    } finally {
      setIsSubmitting(false);
    }
  }


  const roleItems = Object.entries(roleLabels).map(([role, label]) => (
    <SelectItem key={role} value={role} className="focus:bg-primary/10 focus:text-secondary">{label}</SelectItem>
  ));

  return (
    <div className="min-w-0 space-y-4">
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_13rem_auto] sm:items-end">
        <form
          className="space-y-2"
          onSubmit={(event) => {
            event.preventDefault();
            updateQuery({ search: String(new FormData(event.currentTarget).get('search') ?? '').trim(), page: '1' });
          }}
        >
          <label htmlFor={'user-search'} className="text-sm font-medium text-secondary">{t('staff.search')}</label>
          <div className="flex gap-2">
            <Input key={query.search} id={'user-search'} type="search" name="search" defaultValue={query.search} className="min-w-0 bg-card" />
            <Button type="submit" size="icon" className="shrink-0" aria-label={t('staff.search')}><Search className="size-4" /></Button>
          </div>
        </form>
        <div className="space-y-2">
          <label htmlFor={'role-filter'} className="text-sm font-medium text-secondary">{t('staff.role')}</label>
          <Select dir={dir} value={query.role ?? 'ALL'} onValueChange={(role) => updateQuery({ role, page: '1' })}>
            <SelectTrigger id={'role-filter'} className="bg-card"><SelectValue /></SelectTrigger>
            <SelectContent className="dashboard-workspace">
              <SelectItem value="ALL" className="focus:bg-primary/10 focus:text-secondary">{t('staff.allRoles')}</SelectItem>
              {roleItems}
            </SelectContent>
          </Select>
        </div>
        {(query.search || query.role) && (
          <Button variant="outline" className="hover:text-secondary" onClick={() => router.push(pathname)}>{t('staff.clear')}</Button>
        )}
      </div>
      <StaffRecords
        rows={result.data}
        emptyDescription={t('staff.none')}
        columns={[
          { key: 'displayName', header: t('dashboard.name'), render: (user) => (
            <div><p dir="auto">{user.displayName}</p><bdi className="text-xs text-muted-foreground">{user.email}</bdi></div>
          ) },
          { key: 'role', header: t('staff.role'), render: (user) => (
            <Select
              dir={dir}
              value={user.role}
              onValueChange={(role: ApplicationRole) => {
                if (role !== user.role) setPendingRole({ user, role });
              }}
            >
              <SelectTrigger className="max-w-44 bg-card" aria-label={t('staff.change', { name: user.displayName })}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="dashboard-workspace">{roleItems}</SelectContent>
            </Select>
          ) },
          { key: 'createdAt', header: t('staff.joined'), render: ({ createdAt }) => recordDate(createdAt, locale) },
          { key: 'id', header: t('dashboard.account'), render: (user) => (
            <Button variant="link" size="sm" className="gap-2 px-0" onClick={() => setSelectedUser(user)}>
              <Eye className="size-4" aria-hidden="true" />{t('staff.open')}<span className="sr-only">{user.displayName}</span>
            </Button>
          ) },
        ]}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <span>{t('dashboard.users')} · {result.total.toLocaleString(locale)}</span>
        {result.totalPages > 1 && (
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hover:text-secondary" disabled={result.page <= 1} onClick={() => updateQuery({ page: String(result.page - 1) })}>
              <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden="true" />{t('staff.previous')}
            </Button>
            <bdi>{result.page} / {result.totalPages}</bdi>
            <Button variant="outline" size="sm" className="hover:text-secondary" disabled={result.page >= result.totalPages} onClick={() => updateQuery({ page: String(result.page + 1) })}>
              {t('staff.next')}<ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
      <UserDetailDrawer user={selectedUser} open={selectedUser !== null} onOpenChange={(open) => !open && setSelectedUser(null)} />
      <AlertDialog open={pendingRole !== null} onOpenChange={(open) => !open && !isSubmitting && setPendingRole(null)}>
        <AlertDialogContent dir={dir} className="dashboard-workspace w-[calc(100%-2rem)] rounded-xl bg-card">
          <AlertDialogTitle className="text-secondary">{t('staff.save')}</AlertDialogTitle>
          <AlertDialogDescription className="break-words">
            {pendingRole && t('staff.confirm', { name: pendingRole.user.displayName, role: roleLabels[pendingRole.role] })}
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel className="hover:text-secondary" disabled={isSubmitting}>{t('staff.cancel')}</AlertDialogCancel>
            <Button disabled={isSubmitting} onClick={confirmRoleChange}>{t('staff.save')}</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
