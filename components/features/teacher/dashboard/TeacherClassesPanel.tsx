import DataTable, { DataTableColumn } from '@/components/shared/DataTable';
import { TeacherClassRow } from '@/types/teacher';

const classRows: TeacherClassRow[] = [
  { id: '1', className: 'React Advanced Patterns', nextSession: '2026-04-16 09:00', students: 34 },
  { id: '2', className: 'Node.js APIs', nextSession: '2026-04-17 14:00', students: 28 },
  { id: '3', className: 'Intro to AI', nextSession: '2026-04-19 11:00', students: 41 },
];

const columns: DataTableColumn<TeacherClassRow>[] = [
  { key: 'className', header: 'Class' },
  { key: 'nextSession', header: 'Next Session' },
  { key: 'students', header: 'Students' },
];

export default function TeacherClassesPanel() {
  return <DataTable rows={classRows} columns={columns} rowKey={(row) => row.id} />;
}
