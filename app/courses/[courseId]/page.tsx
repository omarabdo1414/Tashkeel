import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import { courseCatalog } from '@/lib/courseCatalog';

export default async function PublicCourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = courseCatalog.find((item) => item.id === Number(courseId));

  if (!course) notFound();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fffdf9] px-4 pb-20 pt-32 text-slate-950">
        <article className="mx-auto max-w-4xl">
          <Link href="/courses" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
            ← Back to courses
          </Link>
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">{course.category}</p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{course.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{course.description}</p>
            <div className="mt-8 grid gap-4 border-y border-slate-200 py-6 sm:grid-cols-3">
              <div><p className="text-sm text-slate-500">Level</p><p className="mt-1 font-semibold">{course.level}</p></div>
              <div><p className="text-sm text-slate-500">Format</p><p className="mt-1 font-semibold">{course.duration}</p></div>
              <div><p className="text-sm text-slate-500">Price</p><p className="mt-1 font-semibold">{course.price.toLocaleString('en-EG')} EGP</p></div>
            </div>
            <p className="text-sm text-slate-600">Topics: {course.technologies.join(' · ')}</p>
            <p className="mt-8 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
              Enrollment and lesson access will be available when this course launches.
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
