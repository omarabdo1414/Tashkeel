import assert from 'node:assert/strict';
import test from 'node:test';

import { courseCatalog } from './courseCatalog.ts';
import { studentLearningData } from './studentLearningData.ts';

const studentLearningCourses = studentLearningData.map((enrollment) => ({
  ...enrollment,
  course: courseCatalog.find(({ id }) => id === enrollment.courseId),
}));

test('My Learning contains the selected catalog courses in order', () => {
  assert.deepEqual(
    studentLearningCourses.map(({ course }) => course.title),
    [
      'C++ Programming Fundamentals',
      'JavaScript for Beginners',
      'React Basics',
    ]
  );
});

test('each enrolled course has valid progress and current lesson data', () => {
  for (const enrollment of studentLearningCourses) {
    assert.ok(enrollment.progress > 0 && enrollment.progress < 100);
    assert.ok(enrollment.currentLessonId.length > 0);
    assert.ok(enrollment.currentLessonTitle.length > 0);
    assert.match(enrollment.course.image, /^\/assets\/courses\/.+\.png$/);
  }
});
