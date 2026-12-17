'use client';

import { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import CourseCatalogGrid from '@/components/shared/CourseCatalogGrid';
import type { PublicCourse } from '@/lib/catalog/service';

export default function CourseCatalogClient({ courses }: { courses: PublicCourse[] }) {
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
        <Input aria-label="Search courses" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search courses" />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger aria-label="Filter by category"><SelectValue placeholder="All categories" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'course' : 'courses'}</p>
      <CourseCatalogGrid courses={filtered} columns={3} />
    </>
  );
}
