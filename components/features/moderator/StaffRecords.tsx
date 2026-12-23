import { Inbox } from 'lucide-react';
import type { DataTableColumn } from '@/components/shared/DataTable';
import { Table, TableBody, TableRow, TableCell, TableHeader, TableHead } from '@/components/ui/table';
import { translate, type Locale } from '@/lib/i18n/messages';

export function recordDate(value: string, locale: Locale) {
  return new Date(value).toLocaleDateString(locale === 'ar' ? 'ar-EG' : 'en-GB', {
    dateStyle: 'medium',
    timeZone: 'Africa/Cairo',
  });
}

const statusClasses: Record<string, string> = {
  pending: 'bg-[var(--color-warning)]/10 text-[var(--color-warning)]',
  coming_soon: 'bg-[var(--color-warning)]/10 text-[var(--color-warning)]',
  pending_review: 'bg-[var(--color-warning)]/10 text-[var(--color-warning)]',
  pending_payment: 'bg-[var(--color-warning)]/10 text-[var(--color-warning)]',
  active: 'border border-[var(--color-success)]/30 text-[var(--color-success)]',
  approved: 'border border-[var(--color-success)]/30 text-[var(--color-success)]',
  published: 'border border-[var(--color-success)]/30 text-[var(--color-success)]',
  rejected: 'border border-destructive/30 bg-card text-destructive',
};

const courseLabels: Record<string, string> = {
  published: 'common.statusPublished',
  draft: 'common.statusDraft',
  coming_soon: 'common.statusComingSoon',
  archived: 'common.statusArchived',
};

export function RecordStatus({ status, label, locale }: { status: string; label?: string; locale: Locale }) {
  const tone = statusClasses[status] ?? 'bg-muted text-secondary';
  return (
    <span className={`inline-flex rounded-md px-2 py-1 text-xs font-semibold ${tone}`}>
      {label ?? translate(locale, courseLabels[status] ?? `staff.${status}`)}
    </span>
  );
}

interface StaffRecordsProps<T> {
  rows: T[];
  columns: DataTableColumn<T>[];
  emptyDescription: string;
}

export default function StaffRecords<T extends { id: string }>({ rows, columns, emptyDescription }: StaffRecordsProps<T>) {
  if (!rows.length) {
    return (
      <p role="status" className="flex items-center gap-3 rounded-xl border bg-card px-5 py-6 text-sm text-secondary">
        <Inbox aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
        {emptyDescription}
      </p>
    );
  }

  return (
    <div className="@container min-w-0 rounded-xl border bg-card">
      <Table className="block @3xl:table">
        <TableHeader className="sr-only @3xl:not-sr-only">
          <TableRow className="bg-muted/50">
            {columns.map(({ key, header }) => (
              <TableHead key={String(key)} scope="col" className="h-11 text-start text-xs font-semibold text-secondary">
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody className="block @3xl:table-row-group">
          {rows.map((row) => (
            <TableRow key={row.id} className="block space-y-2 p-4 hover:bg-primary/5 @3xl:table-row @3xl:space-y-0 @3xl:p-0">
              {columns.map(({ key, header, render }) => (
                <TableCell key={String(key)} className="grid grid-cols-[minmax(0,30%)_minmax(0,1fr)] items-center gap-3 p-0 text-start first:font-medium first:text-secondary @3xl:table-cell @3xl:px-4 @3xl:py-3">
                  <span aria-hidden="true" className="text-xs font-medium text-muted-foreground @3xl:hidden">{header}</span>
                  <div className="min-w-0 [overflow-wrap:anywhere]">{render ? render(row) : String(row[key] ?? '')}</div>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
