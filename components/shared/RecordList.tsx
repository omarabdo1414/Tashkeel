import DataTable, { type DataTableColumn } from '@/components/shared/DataTable';
import OperationalState from '@/components/shared/OperationalState';
import PageHeader from '@/components/shared/PageHeader';

export default function RecordList<T extends { id: string }>({
  title,
  description,
  emptyDescription,
  rows,
  columns,
}: {
  title: string;
  description: string;
  emptyDescription: string;
  rows: T[];
  columns: DataTableColumn<T>[];
}) {
  return (
    <div className="space-y-5">
      <PageHeader title={title} subtitle={description} />
      {rows.length === 0 ? (
        <OperationalState kind="empty" title={`No ${title.toLowerCase()} yet`} description={emptyDescription} />
      ) : (
        <DataTable rows={rows} columns={columns} rowKey={({ id }) => id} />
      )}
    </div>
  );
}
