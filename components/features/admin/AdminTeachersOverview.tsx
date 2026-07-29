'use client';

import { BookOpen, CheckCircle2, GraduationCap, Search, Users } from 'lucide-react';
import { useState } from 'react';
import AdminMetricCard from '@/components/features/admin/AdminMetricCard';
import AdminPageHeading from '@/components/features/admin/AdminPageHeading';
import AdminPreviewBadge from '@/components/features/admin/AdminPreviewBadge';
import AdminStatusBadge from '@/components/features/admin/AdminStatusBadge';
import type { AdminTeacherPreview } from '@/types/admin';

const teacherStatusDetails = {
  VERIFIED: { label: 'Verified', tone: 'success' },
  PENDING: { label: 'Pending', tone: 'warning' },
  SUSPENDED: { label: 'Suspended', tone: 'error' },
} as const;

const activityDateFormatter = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
});

export default function AdminTeachersOverview({ teachers }: { teachers: AdminTeacherPreview[] }): JSX.Element {
  const [searchTerm, setSearchTerm] = useState('');
  const [status, setStatus] = useState<AdminTeacherPreview['status'] | 'ALL'>('ALL');
  const [expertise, setExpertise] = useState('ALL');

  const expertiseOptions = Array.from(new Set(teachers.flatMap((teacher) => teacher.expertise))).sort();
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredTeachers = teachers.filter((teacher) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      [teacher.name, ...teacher.expertise].some((value) => value.toLowerCase().includes(normalizedSearch));

    return matchesSearch && (status === 'ALL' || teacher.status === status) && (expertise === 'ALL' || teacher.expertise.includes(expertise));
  });

  const verifiedCount = teachers.filter((teacher) => teacher.status === 'VERIFIED').length;
  const activeCourseCount = teachers.reduce((total, teacher) => total + teacher.activeCourses, 0);
  const learnerCount = teachers.reduce((total, teacher) => total + teacher.learnerCount, 0);

  return (
    <div className={'space-y-6'}>
      <AdminPageHeading
        eyebrow={'Faculty'}
        title={'Teacher roster'}
        description={'Preview data for verification, teaching load, learner reach, and recent roster activity.'}
        actions={<AdminPreviewBadge />}
      />

      <section className={'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'} aria-label={'Teacher metrics'}>
        <AdminMetricCard label={'Teachers'} value={teachers.length} detail={'Profiles in the preview roster'} icon={GraduationCap} />
        <AdminMetricCard
          label={'Verification'}
          value={`${verifiedCount}/${teachers.length}`}
          detail={'Teacher profiles verified'}
          icon={CheckCircle2}
          tone={'success'}
        />
        <AdminMetricCard label={'Active courses'} value={activeCourseCount} detail={'Across all preview teachers'} icon={BookOpen} tone={'accent'} />
        <AdminMetricCard
          label={'Learners'}
          value={learnerCount.toLocaleString('en')}
          detail={'Reached by this preview roster'}
          icon={Users}
          tone={'info'}
        />
      </section>

      <section className={'card card-border bg-base-100 shadow-sm'} aria-labelledby={'teacher-directory-heading'}>
        <div className={'card-body gap-0 p-0'}>
          <div className={'border-b border-base-300 px-5 py-4'}>
            <h2 id={'teacher-directory-heading'} className={'font-bold text-base-content'}>Teacher directory</h2>
            <p className={'mt-1 text-xs text-base-content/55'}>{filteredTeachers.length} of {teachers.length} preview records</p>
          </div>

          <div className={'grid grid-cols-1 gap-4 border-b border-base-300 bg-base-200/55 p-5 md:grid-cols-3'}>
            <div className={'space-y-2'}>
              <label htmlFor={'teacher-search'} className={'text-xs font-bold text-base-content/70'}>Search teachers</label>
              <label className={'input w-full items-center gap-2 bg-base-100'}>
                <Search className={'h-4 w-4 text-base-content/45'} aria-hidden={'true'} />
                <input
                  id={'teacher-search'}
                  type={'search'}
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder={'Teacher or expertise'}
                  className={'grow'}
                />
              </label>
            </div>
            <div className={'space-y-2'}>
              <label htmlFor={'teacher-status'} className={'text-xs font-bold text-base-content/70'}>Verification status</label>
              <select
                id={'teacher-status'}
                className={'select w-full bg-base-100'}
                value={status}
                onChange={(event) => setStatus(event.target.value as AdminTeacherPreview['status'] | 'ALL')}
              >
                <option value={'ALL'}>All statuses</option>
                <option value={'VERIFIED'}>Verified</option>
                <option value={'PENDING'}>Pending</option>
                <option value={'SUSPENDED'}>Suspended</option>
              </select>
            </div>
            <div className={'space-y-2'}>
              <label htmlFor={'teacher-expertise'} className={'text-xs font-bold text-base-content/70'}>Expertise category</label>
              <select id={'teacher-expertise'} className={'select w-full bg-base-100'} value={expertise} onChange={(event) => setExpertise(event.target.value)}>
                <option value={'ALL'}>All expertise</option>
                {expertiseOptions.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>

          {filteredTeachers.length === 0 ? (
            <div className={'grid min-h-52 place-items-center px-5 py-10 text-center'}>
              <div>
                <p className={'font-bold text-base-content'}>No teachers match these filters</p>
                <p className={'mt-1 text-sm text-base-content/55'}>Try a broader search or choose a different verification or expertise category.</p>
              </div>
            </div>
          ) : (
            <>
              <div className={'hidden lg:block'}>
                <div className={'overflow-x-auto'}>
                  <table className={'table'}>
                    <caption className={'sr-only'}>Teacher roster preview</caption>
                    <thead>
                      <tr>
                        <th>Teacher</th>
                        <th>Verification</th>
                        <th>Expertise</th>
                        <th className={'text-right'}>Active courses</th>
                        <th className={'text-right'}>Learners</th>
                        <th className={'text-right'}>Rating</th>
                        <th>Last active</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTeachers.map((teacher) => {
                        const statusDetail = teacherStatusDetails[teacher.status];

                        return (
                          <tr key={teacher.id}>
                            <td className={'min-w-56 max-w-sm'}><p className={'break-words font-semibold text-base-content'}>{teacher.name}</p></td>
                            <td><AdminStatusBadge label={statusDetail.label} tone={statusDetail.tone} /></td>
                            <td className={'min-w-52 max-w-sm'}>
                              <div className={'flex flex-wrap gap-1.5'}>
                                {teacher.expertise.map((item) => <span key={item} className={'badge badge-ghost badge-sm'}>{item}</span>)}
                              </div>
                            </td>
                            <td className={'text-right tabular-nums text-base-content/70'}>{teacher.activeCourses}</td>
                            <td className={'text-right tabular-nums text-base-content/70'}>{teacher.learnerCount.toLocaleString('en')}</td>
                            <td className={'text-right tabular-nums text-base-content/70'}>{teacher.rating.toFixed(1)}</td>
                            <td className={'whitespace-nowrap text-base-content/60'}>{activityDateFormatter.format(new Date(teacher.lastActiveAt))}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className={'grid gap-3 p-4 lg:hidden'}>
                {filteredTeachers.map((teacher) => {
                  const statusDetail = teacherStatusDetails[teacher.status];

                  return (
                    <article key={teacher.id} className={'card card-border bg-base-100 shadow-none'}>
                      <div className={'card-body gap-4 p-4'}>
                        <div className={'flex items-start justify-between gap-3'}>
                          <div className={'min-w-0'}>
                            <h3 className={'break-words font-bold leading-5 text-base-content'}>{teacher.name}</h3>
                            <div className={'mt-2 flex flex-wrap gap-1.5'}>
                              {teacher.expertise.map((item) => <span key={item} className={'badge badge-ghost badge-sm'}>{item}</span>)}
                            </div>
                          </div>
                          <AdminStatusBadge label={statusDetail.label} tone={statusDetail.tone} />
                        </div>
                        <dl className={'grid grid-cols-2 gap-x-4 gap-y-3 border-t border-base-300 pt-3 text-sm'}>
                          <div><dt className={'text-xs text-base-content/50'}>Active courses</dt><dd className={'mt-1 font-semibold tabular-nums text-base-content'}>{teacher.activeCourses}</dd></div>
                          <div><dt className={'text-xs text-base-content/50'}>Learners</dt><dd className={'mt-1 font-semibold tabular-nums text-base-content'}>{teacher.learnerCount.toLocaleString('en')}</dd></div>
                          <div><dt className={'text-xs text-base-content/50'}>Rating</dt><dd className={'mt-1 font-semibold tabular-nums text-base-content'}>{teacher.rating.toFixed(1)}</dd></div>
                          <div><dt className={'text-xs text-base-content/50'}>Last active</dt><dd className={'mt-1 whitespace-nowrap font-semibold text-base-content'}>{activityDateFormatter.format(new Date(teacher.lastActiveAt))}</dd></div>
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
