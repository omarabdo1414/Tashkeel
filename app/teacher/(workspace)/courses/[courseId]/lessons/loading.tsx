import OperationalState from '@/components/shared/OperationalState';

export default function TeacherLessonsLoading() {
  return <OperationalState kind="loading" label="Loading course lessons…" />;
}
