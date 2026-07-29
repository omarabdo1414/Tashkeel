'use client';

import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, Eye, Search, ShieldAlert, UserCog } from 'lucide-react';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import OperationalState from '@/components/shared/OperationalState';
import ReasonDialog from '@/components/shared/ReasonDialog';
import AdminPageHeading from '@/components/features/admin/AdminPageHeading';
import AdminStatusBadge from '@/components/features/admin/AdminStatusBadge';
import UserDetailDrawer from '@/components/features/admin/UserDetailDrawer';
import type { ApplicationRole, AccountStatus, DashboardUser, ListUsersQuery, PaginatedResult } from '@/types/dashboard';

interface UserManagementTableProps {
  result: PaginatedResult<DashboardUser>;
  query: ListUsersQuery;
  onChangeUserRole: (id: string, role: ApplicationRole) => Promise<void>;
  onChangeAccountStatus: (id: string, status: AccountStatus, reason: string) => Promise<void>;
}

interface PendingRoleChange {
  user: DashboardUser;
  role: ApplicationRole;
}

interface PendingStatusChange {
  user: DashboardUser;
  status: AccountStatus;
}

const roleLabels: Record<ApplicationRole, string> = {
  ADMIN: 'Admin',
  MODERATOR: 'Moderator',
  STUDENT: 'Student',
  TUTOR: 'Tutor',
};

const statusDetails: Record<
  AccountStatus,
  { label: string; tone: 'neutral' | 'success' | 'warning' | 'error' }
> = {
  ACTIVE: { label: 'Active', tone: 'success' },
  DISABLED: { label: 'Disabled', tone: 'neutral' },
  PENDING: { label: 'Pending', tone: 'warning' },
  SUSPENDED: { label: 'Suspended', tone: 'error' },
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(value));
}

export default function UserManagementTable({
  result,
  query,
  onChangeUserRole,
  onChangeAccountStatus,
}: UserManagementTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedUser, setSelectedUser] = useState<DashboardUser | null>(null);
  const [pendingRole, setPendingRole] = useState<PendingRoleChange | null>(null);
  const [pendingStatus, setPendingStatus] = useState<PendingStatusChange | null>(null);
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
      toast.success(`Updated ${pendingRole.user.displayName}'s role to ${roleLabels[pendingRole.role]}.`);
      setPendingRole(null);
      router.refresh();
    } catch {
      toast.error('The role could not be updated. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function confirmStatusChange(reason: string) {
    if (!pendingStatus) return;

    setIsSubmitting(true);
    try {
      await onChangeAccountStatus(pendingStatus.user.id, pendingStatus.status, reason);
      toast.success(
        pendingStatus.status === 'SUSPENDED'
          ? `${pendingStatus.user.displayName} has been suspended.`
          : `${pendingStatus.user.displayName}'s account is active.`,
      );
      setPendingStatus(null);
      router.refresh();
    } catch {
      toast.error('The account status could not be updated. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={'min-w-0 space-y-6'}>
      <AdminPageHeading
        eyebrow={'People'}
        title={'User management'}
        description={'Search application users, review safe account details, and manage role or access changes.'}
        actions={<span className={'badge badge-ghost whitespace-nowrap font-semibold'}>{result.total} total users</span>}
      />

      <section className={'card card-border min-w-0 bg-base-100 shadow-sm'} aria-labelledby={'users-table-heading'}>
        <div className={'card-body gap-0 p-0'}>
          <div className={'border-b border-base-300 px-5 py-4'}>
            <h2 id={'users-table-heading'} className={'font-bold text-base-content'}>Application users</h2>
            <p className={'mt-1 text-xs text-base-content/55'}>Live account records and operational controls.</p>
          </div>

          <div className={'grid grid-cols-1 gap-4 border-b border-base-300 bg-base-200/55 p-5 md:grid-cols-4'}>
            <div className={'space-y-2 md:col-span-2'}>
              <label htmlFor={'user-search'} className={'text-xs font-bold text-base-content/70'}>Search users</label>
              <div className={'relative'}>
                <Search className={'pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-base-content/45'} aria-hidden={'true'} />
                <Input
                  id={'user-search'}
                  defaultValue={query.search ?? ''}
                  placeholder={'Name or email'}
                  className={'bg-base-100 pl-9'}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      updateQuery({ search: event.currentTarget.value, page: '1' });
                    }
                  }}
                />
              </div>
            </div>
            <div className={'space-y-2'}>
              <label htmlFor={'role-filter'} className={'text-xs font-bold text-base-content/70'}>Role</label>
              <select
                id={'role-filter'}
                aria-label={'Role filter'}
                value={query.role ?? 'ALL'}
                className={'select w-full bg-base-100'}
                onChange={(event) => updateQuery({ role: event.target.value, page: '1' })}
              >
                <option value={'ALL'}>All roles</option>
                <option value={'STUDENT'}>Student</option>
                <option value={'TUTOR'}>Tutor</option>
                <option value={'MODERATOR'}>Moderator</option>
                <option value={'ADMIN'}>Admin</option>
              </select>
            </div>
            <div className={'space-y-2'}>
              <label htmlFor={'status-filter'} className={'text-xs font-bold text-base-content/70'}>Account status</label>
              <select
                id={'status-filter'}
                aria-label={'Account status filter'}
                value={query.status ?? 'ALL'}
                className={'select w-full bg-base-100'}
                onChange={(event) => updateQuery({ status: event.target.value, page: '1' })}
              >
                <option value={'ALL'}>All statuses</option>
                <option value={'ACTIVE'}>Active</option>
                <option value={'PENDING'}>Pending</option>
                <option value={'SUSPENDED'}>Suspended</option>
                <option value={'DISABLED'}>Disabled</option>
              </select>
            </div>
            <div className={'space-y-2'}>
              <label htmlFor={'confirmation-filter'} className={'text-xs font-bold text-base-content/70'}>Confirmation</label>
              <select
                id={'confirmation-filter'}
                aria-label={'Confirmation filter'}
                value={query.confirmed === undefined ? 'ALL' : String(query.confirmed)}
                className={'select w-full bg-base-100'}
                onChange={(event) => updateQuery({ confirmed: event.target.value, page: '1' })}
              >
                <option value={'ALL'}>All accounts</option>
                <option value={'true'}>Confirmed</option>
                <option value={'false'}>Unconfirmed</option>
              </select>
            </div>
            <div className={'space-y-2'}>
              <label htmlFor={'access-filter'} className={'text-xs font-bold text-base-content/70'}>Access</label>
              <select
                id={'access-filter'}
                aria-label={'Access filter'}
                value={query.blocked === undefined ? 'ALL' : String(query.blocked)}
                className={'select w-full bg-base-100'}
                onChange={(event) => updateQuery({ blocked: event.target.value, page: '1' })}
              >
                <option value={'ALL'}>All accounts</option>
                <option value={'false'}>Access allowed</option>
                <option value={'true'}>Blocked</option>
              </select>
            </div>
          </div>

          {result.data.length === 0 ? (
            <OperationalState
              kind={'empty'}
              title={'No users match these filters'}
              description={'Try clearing a filter or use a different search term.'}
              action={<Button type={'button'} variant={'outline'} onClick={() => router.push(pathname)}>Clear filters</Button>}
            />
          ) : (
            <div className={'overflow-x-auto'}>
              <Table className={'min-w-[46rem]'}>
                <caption className={'sr-only'}>Application users</caption>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead><span className={'sr-only'}>Actions</span></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.data.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <p className={'font-semibold text-base-content'}>{user.displayName}</p>
                        <p className={'text-xs text-base-content/55'}>{user.email}</p>
                      </TableCell>
                      <TableCell>
                        <Select
                          value={user.role}
                          onValueChange={(role: ApplicationRole) => {
                            if (role !== user.role) setPendingRole({ user, role });
                          }}
                        >
                          <SelectTrigger aria-label={`Change role for ${user.displayName}`} className={'w-32'}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(roleLabels).map(([role, label]) => (
                              <SelectItem key={role} value={role}>{label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <AdminStatusBadge label={statusDetails[user.status].label} tone={statusDetails[user.status].tone} />
                      </TableCell>
                      <TableCell className={'whitespace-nowrap text-base-content/60'}>{formatDate(user.createdAt)}</TableCell>
                      <TableCell>
                        <div className={'flex justify-end gap-1'}>
                          <Button type={'button'} variant={'ghost'} size={'icon'} aria-label={`View ${user.displayName}`} onClick={() => setSelectedUser(user)}>
                            <Eye className={'h-4 w-4'} aria-hidden={'true'} />
                          </Button>
                          <Button
                            type={'button'}
                            variant={'ghost'}
                            size={'icon'}
                            aria-label={user.status === 'SUSPENDED' ? `Restore ${user.displayName}` : `Suspend ${user.displayName}`}
                            onClick={() => setPendingStatus({ user, status: user.status === 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED' })}
                          >
                            {user.status === 'SUSPENDED' ? <UserCog className={'h-4 w-4'} aria-hidden={'true'} /> : <ShieldAlert className={'h-4 w-4 text-error'} aria-hidden={'true'} />}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          <div className={'flex flex-col gap-3 border-t border-base-300 px-5 py-4 sm:flex-row sm:items-center sm:justify-between'}>
            <p className={'text-sm text-base-content/60'}>Page {result.page} of {Math.max(result.totalPages, 1)}</p>
            <div className={'flex gap-2'}>
              <Button type={'button'} variant={'outline'} size={'sm'} disabled={result.page <= 1} onClick={() => updateQuery({ page: String(result.page - 1) })}>
                <ChevronLeft className={'mr-1 h-4 w-4'} aria-hidden={'true'} />Previous
              </Button>
              <Button type={'button'} variant={'outline'} size={'sm'} disabled={result.page >= result.totalPages} onClick={() => updateQuery({ page: String(result.page + 1) })}>
                Next<ChevronRight className={'ml-1 h-4 w-4'} aria-hidden={'true'} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <UserDetailDrawer user={selectedUser} open={selectedUser !== null} onOpenChange={(open) => !open && setSelectedUser(null)} />
      <ReasonDialog
        open={pendingRole !== null}
        onOpenChange={(open) => !open && setPendingRole(null)}
        title={'Confirm role change'}
        description={pendingRole ? `Change ${pendingRole.user.displayName}'s role to ${roleLabels[pendingRole.role]}?` : 'Confirm this role change.'}
        actionLabel={'Confirm role change'}
        isSubmitting={isSubmitting}
        onConfirm={confirmRoleChange}
      />
      <ReasonDialog
        open={pendingStatus !== null}
        onOpenChange={(open) => !open && setPendingStatus(null)}
        title={pendingStatus?.status === 'SUSPENDED' ? 'Suspend account' : 'Restore account'}
        description={pendingStatus?.status === 'SUSPENDED' ? `Suspend ${pendingStatus?.user.displayName}? This blocks access immediately.` : `Restore access for ${pendingStatus?.user.displayName}?`}
        actionLabel={pendingStatus?.status === 'SUSPENDED' ? 'Suspend account' : 'Restore account'}
        requiredReason={pendingStatus?.status === 'SUSPENDED'}
        isSubmitting={isSubmitting}
        onConfirm={confirmStatusChange}
      />
    </div>
  );
}
