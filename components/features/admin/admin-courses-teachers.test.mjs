import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('courses and teachers render operational preview screens', () => {
  const courses = fs.readFileSync('components/features/admin/AdminCoursesOverview.tsx', 'utf8');
  const teachers = fs.readFileSync('components/features/admin/AdminTeachersOverview.tsx', 'utf8');

  for (const label of ['Course operations', 'Publishing status', 'Enrollments', 'Updated']) {
    assert.match(courses, new RegExp(label));
  }

  for (const label of ['Teacher roster', 'Verification', 'Active courses', 'Learners', 'Rating']) {
    assert.match(teachers, new RegExp(label));
  }

  assert.match(courses, /Preview data/);
  assert.match(teachers, /Preview data/);
});

test('shared admin primitives expose the approved card and badge contracts', () => {
  const heading = fs.readFileSync('components/features/admin/AdminPageHeading.tsx', 'utf8');
  const preview = fs.readFileSync('components/features/admin/AdminPreviewBadge.tsx', 'utf8');
  const metric = fs.readFileSync('components/features/admin/AdminMetricCard.tsx', 'utf8');
  const status = fs.readFileSync('components/features/admin/AdminStatusBadge.tsx', 'utf8');

  assert.match(heading, /eyebrow\?: string/);
  assert.match(heading, /actions\?: ReactNode/);
  assert.doesNotMatch(heading, /usePathname/);
  assert.match(preview, /badge/);
  assert.match(preview, /Preview data/);
  assert.match(metric, /card card-border/);
  assert.match(metric, /LucideIcon/);
  assert.match(status, /badge/);
  for (const tone of ['neutral', 'success', 'warning', 'error', 'info']) {
    assert.match(status, new RegExp(`badge-${tone}`));
  }
});

test('preview lists provide labelled local filters and responsive records', () => {
  const courses = fs.readFileSync('components/features/admin/AdminCoursesOverview.tsx', 'utf8');
  const teachers = fs.readFileSync('components/features/admin/AdminTeachersOverview.tsx', 'utf8');

  for (const source of [courses, teachers]) {
    assert.match(source, /useState/);
    assert.match(source, /type=\{'search'\}/);
    assert.match(source, /hidden lg:block/);
    assert.match(source, /lg:hidden/);
  }

  assert.match(courses, /No courses match these filters/);
  assert.match(teachers, /No teachers match these filters/);
  assert.doesNotMatch(courses, /<button/);
  assert.doesNotMatch(teachers, /<button/);
});

test('admin courses renders live records with empty and error states', () => {
  const coursesRoute = fs.readFileSync('app/admin/courses/page.tsx', 'utf8');

  assert.match(coursesRoute, /courses = await dashboardService\.listAdminCourses\(\)/);
  assert.match(coursesRoute, /if \(!courses\) return <OperationalState kind="error"/);
  assert.match(coursesRoute, /<StaffRecords\b/);
  assert.match(coursesRoute, /rows=\{selected \? courses\.filter/);
  assert.match(coursesRoute, /dashboardService\.listAdminCourses/);
  assert.match(coursesRoute, /emptyDescription=/);
  assert.doesNotMatch(coursesRoute, /adminPreviewFixtures|AdminCoursesOverview/);
});
