import { Suspense } from 'react';
import OperationalState from '@/components/shared/OperationalState';
import UserManagementTable from '@/components/features/admin/UserManagementTable';
import { dashboardService } from '@/lib/dashboard/service';
import type { AccountStatus, ApplicationRole, ListUsersQuery } from '@/types/dashboard';

interface AdminUsersPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const accountStatuses = new Set<AccountStatus>(['PENDING', 'ACTIVE', 'SUSPENDED', 'DISABLED']);
const applicationRoles = new Set<ApplicationRole>(['STUDENT', 'TUTOR', 'MODERATOR', 'ADMIN']);

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function booleanParam(value: string | undefined) {
  if (value === 'true') return true;
  if (value === 'false') return false;
  return undefined;
}

function normalizeQuery(params: Record<string, string | string[] | undefined>): ListUsersQuery {
  const role = firstParam(params.role);
  const status = firstParam(params.status);
  const page = Number(firstParam(params.page));

  return {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    search: firstParam(params.search)?.trim() || undefined,
    role: role && applicationRoles.has(role as ApplicationRole) ? role as ApplicationRole : undefined,
    status: status && accountStatuses.has(status as AccountStatus) ? status as AccountStatus : undefined,
    confirmed: booleanParam(firstParam(params.confirmed)),
    blocked: booleanParam(firstParam(params.blocked)),
  };
}

async function UsersContent({ searchParams }: AdminUsersPageProps) {
  const query = normalizeQuery(await searchParams);
  const result = await dashboardService.listUsers(query).catch(() => null);

  if (!result) {
    return <OperationalState kind={'error'} title={'User records are unavailable'} message={'We could not load application users. Please refresh and try again.'} />;
  }

  async function changeUserRole(id: string, role: ApplicationRole) {
    'use server';
    await dashboardService.changeUserRole(id, role);
  }

  async function changeAccountStatus(id: string, status: AccountStatus, reason: string) {
    'use server';
    await dashboardService.changeAccountStatus(id, status, reason);
  }

  return (
    <UserManagementTable
      result={result}
      query={query}
      onChangeUserRole={changeUserRole}
      onChangeAccountStatus={changeAccountStatus}
    />
  );
}

export default function AdminUsersPage({ searchParams }: AdminUsersPageProps) {
  return (
    <div className={'min-w-0'}>
      <Suspense fallback={<OperationalState kind={'loading'} label={'Loading application users...'} />}>
        <UsersContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
