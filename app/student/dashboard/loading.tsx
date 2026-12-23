import OperationalState from '@/components/shared/OperationalState';

export default function StudentDashboardLoading() {
  return <OperationalState kind="loading" iconSize={24} label="Loading your learning dashboard…" />;
}
