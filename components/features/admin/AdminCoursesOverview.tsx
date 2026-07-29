'use client';

import { BookOpen, CheckCircle2, Clock3, Search, Users } from 'lucide-react';
import { useState } from 'react';
import AdminMetricCard from '@/components/features/admin/AdminMetricCard';
import AdminPageHeading from '@/components/features/admin/AdminPageHeading';
import AdminPreviewBadge from '@/components/features/admin/AdminPreviewBadge';
import AdminStatusBadge from '@/components/features/admin/AdminStatusBadge';
import type { AdminCoursePreview } from '@/types/admin';

const courseStatusDetails = {
  PUBLISHED: { label: 'Published', tone: 'success' },
  IN_REVIEW: { label: 'In review', tone: 'warning' },
  DRAFT: { label: 'Draft', tone: 'neutral' },
} as const;

const dateFormatter = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
});

export default function AdminCoursesOverview({ courses }: { courses: AdminCoursePreview[] }): JSX.Element {
  const [searchTerm, setSearchTerm] = useState('');
  const [status, setStatus] = useState<AdminCoursePreview['status'] | 'ALL'>('ALL');
  const [category, setCategory] = useState('ALL');

  const categories = Array.from(new Set(courses.map((course) => course.category))).sort();
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      [course.title, course.teacherName, course.category].some((value) =>
        value.toLowerCase().includes(normalizedSearch),
      );

    return matchesSearch && (status === 'ALL' || course.status === status) && (category === 'ALL' || course.category === category);
  });

  const publishedCount = courses.filter((course) => course.status === 'PUBLISHED').length;
  const inReviewCount = courses.filter((course) => course.status === 'IN_REVIEW').length;
  const totalEnrollments = courses.reduce((total, course) => total + course.enrollments, 0);

  return (
    <div className={'space-y-6'}>
      <AdminPageHeading
        eyebrow={'Catalog'}
        title={'Course operations'}
        description={'Preview data for publishing status, category coverage, enrollments, and recent catalog updates.'}
        actions={<AdminPreviewBadge />}
      />

      <section className={'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'} aria-label={'Course metrics'}>
        <AdminMetricCard label={'Courses'} value={courses.length} detail={`${categories.length} categories represented`} icon={BookOpen} />
        <AdminMetricCard
          label={'Publishing status'}
          value={`${publishedCount}/${courses.length}`}
          detail={'Published in this preview catalog'}
          icon={CheckCircle2}
          tone={'success'}
        />
        <AdminMetricCard label={'Awaiting review'} value={inReviewCount} detail={'Courses currently in review'} icon={Clock3} tone={'warning'} />
        <AdminMetricCard
          label={'Enrollments'}
          value={totalEnrollments.toLocaleString('en')}
          detail={'Across every preview course'}
          icon={Users}
          tone={'info'}
        />
      </section>

      <section className={'card card-border bg-base-100 shadow-sm'} aria-labelledby={'course-catalog-heading'}>
        <div className={'card-body gap-0 p-0'}>
          <div className={'border-b border-base-300 px-5 py-4'}>
            <h2 id={'course-catalog-heading'} className={'font-bold text-base-content'}>Course catalog</h2>
            <p className={'mt-1 text-xs text-base-content/55'}>{filteredCourses.length} of {courses.length} preview records</p>
          </div>

          <div className={'grid grid-cols-1 gap-4 border-b border-base-300 bg-base-200/55 p-5 md:grid-cols-3'}>
            <div className={'space-y-2'}>
              <label htmlFor={'course-search'} className={'text-xs font-bold text-base-content/70'}>Search courses</label>
              <label className={'input w-full items-center gap-2 bg-base-100'}>
                <Search className={'h-4 w-4 text-base-content/45'} aria-hidden={'true'} />
                <input
                  id={'course-search'}
                  type={'search'}
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder={'Course, teacher, or category'}
                  className={'grow'}
                />
              </label>
            </div>
            <div className={'space-y-2'}>
              <label htmlFor={'course-status'} className={'text-xs font-bold text-base-content/70'}>Publishing status</label>
              <select
                id={'course-status'}
                className={'select w-full bg-base-100'}
                value={status}
                onChange={(event) => setStatus(event.target.value as AdminCoursePreview['status'] | 'ALL')}
              >
                <option value={'ALL'}>All statuses</option>
                <option value={'PUBLISHED'}>Published</option>
                <option value={'IN_REVIEW'}>In review</option>
                <option value={'DRAFT'}>Draft</option>
              </select>
            </div>
            <div className={'space-y-2'}>
              <label htmlFor={'course-category'} className={'text-xs font-bold text-base-content/70'}>Category</label>
              <select id={'course-category'} className={'select w-full bg-base-100'} value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value={'ALL'}>All categories</option>
                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>

          {filteredCourses.length === 0 ? (
            <div className={'grid min-h-52 place-items-center px-5 py-10 text-center'}>
              <div>
                <p className={'font-bold text-base-content'}>No courses match these filters</p>
                <p className={'mt-1 text-sm text-base-content/55'}>Try a broader search or choose a different status or category.</p>
              </div>
            </div>
          ) : (
            <>
              <div className={'hidden lg:block'}>
                <div className={'overflow-x-auto'}>
                  <table className={'table'}>
                    <caption className={'sr-only'}>Course operations preview</caption>
                    <thead>
                      <tr>
                        <th>Course</th>
                        <th>Publishing status</th>
                        <th>Category</th>
                        <th className={'text-right'}>Enrollments</th>
                        <th className={'text-right'}>Rating</th>
                        <th>Updated</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCourses.map((course) => {
                        const statusDetail = courseStatusDetails[course.status];

                        return (
                          <tr key={course.id}>
                            <td className={'min-w-72 max-w-md'}>
                              <p className={'break-words font-semibold text-base-content'}>{course.title}</p>
                              <p className={'mt-1 break-words text-xs text-base-content/55'}>{course.teacherName}</p>
                            </td>
                            <td><AdminStatusBadge label={statusDetail.label} tone={statusDetail.tone} /></td>
                            <td className={'whitespace-nowrap text-base-content/70'}>{course.category}</td>
                            <td className={'text-right tabular-nums text-base-content/70'}>{course.enrollments.toLocaleString('en')}</td>
                            <td className={'text-right tabular-nums text-base-content/70'}>{course.rating.toFixed(1)}</td>
                            <td className={'whitespace-nowrap text-base-content/60'}>{dateFormatter.format(new Date(course.updatedAt))}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className={'grid gap-3 p-4 lg:hidden'}>
                {filteredCourses.map((course) => {
                  const statusDetail = courseStatusDetails[course.status];

                  return (
                    <article key={course.id} className={'card card-border bg-base-100 shadow-none'}>
                      <div className={'card-body gap-4 p-4'}>
                        <div className={'flex items-start justify-between gap-3'}>
                          <div className={'min-w-0'}>
                            <h3 className={'break-words font-bold leading-5 text-base-content'}>{course.title}</h3>
                            <p className={'mt-1 break-words text-xs text-base-content/55'}>{course.teacherName}</p>
                          </div>
                          <AdminStatusBadge label={statusDetail.label} tone={statusDetail.tone} />
                        </div>
                        <dl className={'grid grid-cols-2 gap-x-4 gap-y-3 border-t border-base-300 pt-3 text-sm'}>
                          <div><dt className={'text-xs text-base-content/50'}>Category</dt><dd className={'mt-1 font-semibold text-base-content'}>{course.category}</dd></div>
                          <div><dt className={'text-xs text-base-content/50'}>Enrollments</dt><dd className={'mt-1 font-semibold tabular-nums text-base-content'}>{course.enrollments.toLocaleString('en')}</dd></div>
                          <div><dt className={'text-xs text-base-content/50'}>Rating</dt><dd className={'mt-1 font-semibold tabular-nums text-base-content'}>{course.rating.toFixed(1)}</dd></div>
                          <div><dt className={'text-xs text-base-content/50'}>Updated</dt><dd className={'mt-1 whitespace-nowrap font-semibold text-base-content'}>{dateFormatter.format(new Date(course.updatedAt))}</dd></div>
                        </dl>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
