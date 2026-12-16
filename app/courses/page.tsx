import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import OperationalState from '@/components/shared/OperationalState';
import CourseCatalogClient from '@/components/catalog/CourseCatalogClient';
import { getPublicCourses } from '@/lib/catalog/service';

export default async function CoursesCatalogPage() {
  let courses;
  try {
    courses = await getPublicCourses();
  } catch {
    courses = null;
  }
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fffdf9] pb-20 pt-28 text-slate-950">
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="mb-8 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-normal sm:text-5xl">Courses</h1>
            <p className="mt-3 text-base leading-7 text-slate-600 sm:text-lg">
              Browse courses and see which ones are open or coming soon.
            </p>
          </header>
          {courses ? (
            <CourseCatalogClient courses={courses} />
          ) : (
            <OperationalState kind="error" title="Courses unavailable" message="Could not load courses from Supabase. Please try again later." />
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
