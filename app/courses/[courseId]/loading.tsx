import OperationalState from '@/components/shared/OperationalState';

export default function CourseDetailsLoading() {
  return (
    <main className="min-h-screen bg-background px-4 pb-20 pt-28">
      <section className="mx-auto max-w-6xl">
        <OperationalState kind="loading" label="Loading course details…" />
      </section>
    </main>
  );
}
