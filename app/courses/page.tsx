import { ChevronDown, ChevronLeft, ChevronRight, Search, SlidersHorizontal } from 'lucide-react';
import CourseCatalogGrid from '@/components/shared/CourseCatalogGrid';
import Footer from '@/components/sections/Footer';
import Navbar from '@/components/sections/Navbar';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from '@/components/ui/pagination';
import { courseCatalog } from '@/lib/courseCatalog';
import { COURSES_PER_PAGE, paginateItems } from '@/lib/coursePagination';
import { cn } from '@/lib/utils';

export default async function CoursesCatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { page } = await searchParams;
  const { currentPage, totalPages, items } = paginateItems(
    courseCatalog,
    page,
    COURSES_PER_PAGE
  );

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fffdf9] pb-20 pt-28 text-slate-950">
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="mb-8 flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xl">
              <h1 className="text-4xl font-bold tracking-normal sm:text-5xl">Courses</h1>
              <p className="mt-3 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
                Choose from our curated courses to improve your skills and build amazing projects.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:pt-1">
              <label className="relative block w-full sm:w-[320px]">
                <span className="sr-only">Search courses</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="search"
                  placeholder="Search courses..."
                  disabled
                  title="Course search is not available yet"
                  className="h-[52px] w-full rounded-lg border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-700 shadow-sm outline-none disabled:cursor-not-allowed disabled:opacity-100"
                />
              </label>

              <button
                type="button"
                disabled
                title="Course filters are not available yet"
                className="flex h-[52px] min-w-[142px] items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 shadow-sm disabled:cursor-not-allowed disabled:opacity-100"
              >
                <SlidersHorizontal className="h-5 w-5" />
                Filter
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </header>

          <CourseCatalogGrid
            courses={items}
            columns={3}
            actionHref={(courseId) => `/courses/${courseId}`}
          />

          <Pagination className="mt-12">
              <PaginationContent className="gap-2">
                <PaginationItem>
                  {currentPage > 1 ? (
                    <PaginationLink
                      href={`/courses?page=${currentPage - 1}`}
                      aria-label="Go to previous page"
                      className="rounded-full"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </PaginationLink>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </span>
                  )}
                </PaginationItem>

                {Array.from({ length: totalPages }, (_, index) => {
                  const pageNumber = index + 1;

                  return (
                    <PaginationItem key={pageNumber}>
                      <PaginationLink
                        href={`/courses?page=${pageNumber}`}
                        isActive={pageNumber === currentPage}
                        className={cn(
                          'rounded-full border-0',
                          pageNumber === currentPage &&
                            'bg-emerald-600 text-white hover:bg-emerald-700 hover:text-white'
                        )}
                      >
                        {pageNumber}
                      </PaginationLink>
                    </PaginationItem>
                  );
                })}

                <PaginationItem>
                  {currentPage < totalPages ? (
                    <PaginationLink
                      href={`/courses?page=${currentPage + 1}`}
                      aria-label="Go to next page"
                      className="rounded-full"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </PaginationLink>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  )}
                </PaginationItem>
              </PaginationContent>
          </Pagination>

          <p className="sr-only" aria-live="polite">
            Page {currentPage} of {totalPages}
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
