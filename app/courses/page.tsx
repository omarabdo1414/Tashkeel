'use client';

import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import CourseCatalogGrid from '@/components/shared/CourseCatalogGrid';
import Footer from '@/components/sections/Footer';
import Navbar from '@/components/sections/Navbar';
import { courseCatalog } from '@/lib/courseCatalog';

export default function CoursesCatalogPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All categories');
  const categories = ['All categories', ...new Set(courseCatalog.map((course) => course.category))];

  const filteredCourses = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return courseCatalog.filter((course) => {
      const searchableText = [course.title, course.description, course.category, ...course.technologies]
        .join(' ')
        .toLowerCase();
      const matchesSearch = normalizedSearch.length === 0 || searchableText.includes(normalizedSearch);
      const matchesCategory = category === 'All categories' || course.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [category, search]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fffdf9] pb-20 pt-28 text-slate-950">
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="mb-8 flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xl">
              <h1 className="text-4xl font-bold tracking-normal sm:text-5xl">Courses</h1>
              <p className="mt-3 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
                Choose a practical course and build your programming skills at your own pace.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:pt-1">
              <label className="relative block w-full sm:w-[320px]">
                <span className="sr-only">Search courses</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search courses..."
                  className="h-[52px] w-full rounded-lg border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-700 shadow-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </label>

              <label className="flex h-[52px] min-w-[210px] items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 shadow-sm">
                <SlidersHorizontal className="h-5 w-5" />
                <span className="sr-only">Filter by category</span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="h-full w-full bg-transparent outline-none"
                  aria-label="Filter by category"
                >
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            </div>
          </header>

          <p className="mb-5 text-sm text-slate-600" aria-live="polite">
            {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'}
          </p>

          <CourseCatalogGrid courses={filteredCourses} columns={3} />
        </section>
      </main>
      <Footer />
    </>
  );
}
