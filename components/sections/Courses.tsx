'use client';

import { useState } from 'react';
import CourseCatalogGrid from '@/components/shared/CourseCatalogGrid';
import { Button } from '@/components/ui/button';
import { courseCatalog } from '@/lib/courseCatalog';

const COLUMNS = 4;
const INITIAL_ROWS = 2;
const ROWS_PER_EXPAND = 2;

export default function Courses() {
  const [visibleRows, setVisibleRows] = useState(INITIAL_ROWS);

  const visibleCount = Math.min(visibleRows * COLUMNS, courseCatalog.length);
  const visibleCourses = courseCatalog.slice(0, visibleCount);
  const hasMoreCourses = visibleCount < courseCatalog.length;

  const handleViewMore = () => {
    setVisibleRows((prev) => prev + ROWS_PER_EXPAND);
  };

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Top Courses
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully crafted courses designed to take you from beginner to professional.
          </p>
        </div>

        <div className="mb-12">
          <CourseCatalogGrid courses={visibleCourses} />
        </div>

        {hasMoreCourses && (
          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={handleViewMore}
              className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white rounded-full px-8"
            >
              View More Courses
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
