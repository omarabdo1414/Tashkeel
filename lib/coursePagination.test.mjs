import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';

import { courseCatalog } from './courseCatalog.ts';
import { paginateItems } from './coursePagination.ts';

const items = Array.from({ length: 16 }, (_, index) => index + 1);

const expectedCourses = [
  ['JavaScript for Beginners', '/assets/courses/javascript-for-beginners.png'],
  ['React Basics', '/assets/courses/react-basics.png'],
  ['Node.js for Backend Development', '/assets/courses/nodejs-backend-development.png'],
  ['DevOps Fundamentals', '/assets/courses/devops-fundamentals.png'],
  ['Python Programming', '/assets/courses/python-programming.png'],
  ['Web Development Bootcamp', '/assets/courses/web-development-bootcamp.png'],
  ['Next.js Full Stack Development', '/assets/courses/nextjs-full-stack-development.png'],
  ['C++ Programming Fundamentals', '/assets/courses/cpp-programming-fundamentals.png'],
  ['.NET Development Mastery', '/assets/courses/dotnet-development-mastery.png'],
  ['Laravel Development', '/assets/courses/laravel-development.png'],
  ['Unity Game Development', '/assets/courses/unity-game-development.png'],
  ['Data Analytics', '/assets/courses/data-analytics.png'],
];

test('returns twelve items for the first page', () => {
  const result = paginateItems(items, undefined, 12);

  assert.equal(result.currentPage, 1);
  assert.equal(result.totalPages, 2);
  assert.deepEqual(result.items, items.slice(0, 12));
});

test('returns the remaining items for the second page', () => {
  const result = paginateItems(items, '2', 12);

  assert.equal(result.currentPage, 2);
  assert.deepEqual(result.items, items.slice(12));
});

test('falls back to page one for malformed or out-of-range values', () => {
  for (const requestedPage of ['abc', '0', '-1', '1.5', '3', ['2']]) {
    const result = paginateItems(items, requestedPage, 12);

    assert.equal(result.currentPage, 1);
    assert.deepEqual(result.items, items.slice(0, 12));
  }
});

test('catalog contains exactly the requested courses and image paths', () => {
  assert.deepEqual(
    courseCatalog.map(({ title, image }) => [title, image]),
    expectedCourses
  );
});

test('every catalog card has metadata and a loadable local image', () => {
  for (const course of courseCatalog) {
    assert.match(course.duration, /^\d+ weeks$/);
    assert.ok(course.hours > 0);
    assert.ok(course.projects > 0);
    assert.match(course.price, /^\$\d+$/);

    const imageFile = new URL(`../public${course.image}`, import.meta.url);
    assert.ok(existsSync(imageFile), `Missing image: ${course.image}`);
  }
});
