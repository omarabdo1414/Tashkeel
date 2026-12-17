import OperationalState from '@/components/shared/OperationalState';

export default function CoursesLoading() {
  return (
    <main className="min-h-screen bg-background px-4 pb-20 pt-28">
      <section className="mx-auto max-w-7xl">
        <OperationalState kind="loading" label="Loading courses…" />
      </section>
    </main>
  );
}
