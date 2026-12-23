import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';
import { Suspense } from 'react';
import OperationalState from '@/components/shared/OperationalState';
import UserManagementTable from '@/components/features/admin/UserManagementTable';
import { dashboardService } from '@/lib/dashboard/service';
import type { ApplicationRole, ListUsersQuery } from '@/types/dashboard';

interface AdminUsersPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const applicationRoles = new Set<ApplicationRole>(['STUDENT', 'TUTOR', 'MODERATOR', 'ADMIN']);

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function normalizeQuery(params: Record<string, string | string[] | undefined>): ListUsersQuery {
  const role = firstParam(params.role);
  const page = Number(firstParam(params.page));

  return {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    search: firstParam(params.search)?.trim() || undefined,
    role: role && applicationRoles.has(role as ApplicationRole) ? role as ApplicationRole : undefined,
  };
}

async function UsersContent({ searchParams }: AdminUsersPageProps) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  const query = normalizeQuery(await searchParams);
  const result = await dashboardService.listUsers(query).catch(() => null);

  if (!result) {
    return <OperationalState kind="error" title={t('staff.error')} message={t('common.tryAgainLater')} />;
  }

  async function changeUserRole(id: string, role: ApplicationRole) {
    'use server';
    await dashboardService.changeUserRole(id, role);
  }

  return (
    <UserManagementTable
      result={result}
      query={query}
      onChangeUserRole={changeUserRole}
    />
  );
}

export default async function AdminUsersPage({ searchParams }: AdminUsersPageProps) {
  const locale = await getRequestLocale();
  return (
    <div className={'min-w-0'}>
      <Suspense fallback={<OperationalState kind={'loading'} label={translate(locale, 'staff.loading')} />}>
        <UsersContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
