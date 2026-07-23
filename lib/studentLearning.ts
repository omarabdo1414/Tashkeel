import { courseCatalog, type CourseCatalogItem } from '@/lib/courseCatalog';
import { studentLearningData } from '@/lib/studentLearningData';

export type StudentLearningCourse = {
  course: CourseCatalogItem;
  progress: number;
  currentLessonId: string;
  currentLessonTitle: string;
};

function getCatalogCourse(courseId: number) {
  const course = courseCatalog.find(({ id }) => id === courseId);

  if (!course) {
    throw new Error(`Missing catalog course ${courseId}`);
  }

  return course;
}

export const studentLearningCourses: StudentLearningCourse[] =
  studentLearningData.map(({ courseId, ...progress }) => ({
    course: getCatalogCourse(courseId),
    ...progress,
  }));
