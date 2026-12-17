import OperationalState from '@/components/shared/OperationalState';

export default function TeacherCoursesLoading() {
  return <OperationalState kind="loading" label="Loading assigned courses…" />;
}
