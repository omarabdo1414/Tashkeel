'use client';

import { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import CourseCatalogGrid from '@/components/shared/CourseCatalogGrid';
import type { PublicCourse } from '@/lib/catalog/service';
import { useT } from '@/components/i18n/LocaleProvider';

export default function CourseCatalogClient({ courses }: { courses: PublicCourse[] }) {
  const t = useT();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const categories = [...new Set(courses.map(({ category: value }) => value).filter((value): value is string => Boolean(value)))];
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return courses.filter((course) =>
      (!term || `${course.title} ${course.description ?? ''} ${course.category ?? ''}`.toLowerCase().includes(term)) &&
      (category === 'all' || course.category === category),
    );
  }, [category, courses, search]);

  return (
    <>
      <div className="mb-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_15rem]">
        <Input aria-label={t('coursesPage.searchLabel')} value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t('coursesPage.searchPlaceholder')} />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger aria-label={t('coursesPage.filterByCategory')}><SelectValue placeholder={t('coursesPage.allCategories')} /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('coursesPage.allCategories')}</SelectItem>
            {categories.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">{t(filtered.length === 1 ? 'coursesPage.courseCountSingular' : 'coursesPage.courseCountPlural', { count: filtered.length })}</p>
      <CourseCatalogGrid courses={filtered} columns={3} />
    </>
  );
}
