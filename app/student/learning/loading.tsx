import OperationalState from '@/components/shared/OperationalState';

export default function StudentLearningLoading() {
  return <OperationalState kind="loading" iconSize={24} label="Loading your courses…" />;
}
