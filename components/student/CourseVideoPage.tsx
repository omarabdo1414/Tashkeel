'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  Expand,
  FileText,
  Gauge,
  MessageSquare,
  NotebookPen,
  Play,
  Settings,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { courseCatalog } from '@/lib/courseCatalog';

type CourseVideoPageProps = {
  courseId: string;
  lessonId: string;
};

type LessonState = 'done' | 'upcoming';

type CourseLesson = {
  id: string;
  title: string;
  duration: string;
  state: LessonState;
};

type CourseChapter = {
  id: string;
  title: string;
  progress: string;
  complete: boolean;
  lessons: CourseLesson[];
};

const chapterRows = [
  {
    id: 'introduction',
    title: 'Chapter 1: Introduction',
    progress: '4/4',
    complete: true,
    lessons: [
      { id: 'course-overview', title: '1.1 Course Overview', duration: '08:20', state: 'done' },
      { id: 'cpp-environment', title: '1.2 C++ Environment Setup', duration: '12:35', state: 'done' },
      { id: 'complexity-basics', title: '1.3 Complexity Basics', duration: '14:10', state: 'done' },
      { id: 'first-data-structure', title: '1.4 Your First Data Structure', duration: '11:45', state: 'done' },
    ],
  },
  {
    id: 'arrays-strings',
    title: 'Chapter 2: Arrays & Strings',
    progress: '4/4',
    complete: true,
    lessons: [
      { id: 'array-basics', title: '2.1 Array Basics', duration: '13:15', state: 'done' },
      { id: 'array-traversal', title: '2.2 Array Traversal', duration: '16:40', state: 'done' },
      { id: 'string-operations', title: '2.3 String Operations', duration: '15:05', state: 'done' },
      { id: 'two-pointer-patterns', title: '2.4 Two Pointer Patterns', duration: '18:25', state: 'done' },
    ],
  },
  {
    id: 'linked-lists',
    title: 'Chapter 3: Linked Lists',
    progress: '4/4',
    complete: true,
    lessons: [
      { id: 'linked-list-concepts', title: '3.1 Linked List Concepts', duration: '14:30', state: 'done' },
      { id: 'insertion-deletion', title: '3.2 Insertion & Deletion', duration: '17:50', state: 'done' },
      { id: 'doubly-linked-lists', title: '3.3 Doubly Linked Lists', duration: '12:55', state: 'done' },
      { id: 'linked-list-practice', title: '3.4 Linked List Practice', duration: '19:20', state: 'done' },
    ],
  },
  {
    id: 'stacks-queues',
    title: 'Chapter 4: Stacks and Queues',
    progress: '2/4',
    complete: true,
    lessons: [
      { id: 'intro-to-stacks', title: '4.1 Introduction to Stacks', duration: '10:45', state: 'done' },
      { id: 'stack-operations', title: '4.2 Stack Operations', duration: '18:30', state: 'done' },
      { id: 'intro-to-queues', title: '4.3 Introduction to Queues', duration: '15:20', state: 'upcoming' },
      { id: 'queue-applications', title: '4.4 Queue Applications', duration: '12:10', state: 'upcoming' },
    ],
  },
  {
    id: 'trees',
    title: 'Chapter 5: Trees',
    progress: '0/4',
    complete: false,
    lessons: [
      { id: 'tree-concepts', title: '5.1 Tree Concepts', duration: '16:35', state: 'upcoming' },
      { id: 'binary-trees', title: '5.2 Binary Trees', duration: '18:05', state: 'upcoming' },
      { id: 'tree-traversals', title: '5.3 Tree Traversals', duration: '20:10', state: 'upcoming' },
      { id: 'bst-operations', title: '5.4 BST Operations', duration: '17:40', state: 'upcoming' },
    ],
  },
  {
    id: 'graphs',
    title: 'Chapter 6: Graphs',
    progress: '0/4',
    complete: false,
    lessons: [
      { id: 'graph-basics', title: '6.1 Graph Basics', duration: '15:45', state: 'upcoming' },
      { id: 'graph-representation', title: '6.2 Graph Representation', duration: '14:25', state: 'upcoming' },
      { id: 'bfs-dfs', title: '6.3 BFS and DFS', duration: '22:15', state: 'upcoming' },
      { id: 'shortest-paths', title: '6.4 Shortest Paths', duration: '21:30', state: 'upcoming' },
    ],
  },
] satisfies CourseChapter[];

const tabs = [
  { label: 'Overview', icon: BookOpen, active: true },
  { label: 'Resources', icon: FileText, active: false },
  { label: 'Notes', icon: NotebookPen, active: false },
  { label: 'Discussion', icon: MessageSquare, active: false },
];

export default function CourseVideoPage({ courseId, lessonId }: CourseVideoPageProps) {
  const course = getCourse(courseId);
  const activeChapter = chapterRows.find((chapter) => chapter.lessons.some((lesson) => lesson.id === lessonId)) ?? chapterRows[3];
  const activeLesson = activeChapter.lessons.find((lesson) => lesson.id === lessonId) ?? activeChapter.lessons[1];
  const lessonTitle = activeLesson.title.replace(/^\d+\.\d+\s/, '');
  const lessonNumber = activeChapter.lessons.findIndex((lesson) => lesson.id === activeLesson.id) + 1;

  return (
    <main className="min-h-screen bg-[#fbfbf9] text-slate-950">
      <CourseTopNav />

      <div className="mx-auto grid max-w-[1780px] gap-8 px-4 py-6 sm:px-5 md:px-10 xl:grid-cols-[minmax(0,1fr)_540px] xl:gap-12 xl:px-14">
        <section className="min-w-0">
          <nav className="mb-8 flex flex-wrap items-center gap-3 text-sm font-medium md:mb-10 md:gap-5 md:text-base">
            <Link href="/student/learning" className="text-emerald-700 hover:text-emerald-800">
              My Courses
            </Link>
            <ChevronRight className="h-4 w-4 text-emerald-700" />
            <Link href={`/student/courses/${courseId}`} className="text-emerald-700 hover:text-emerald-800">
              {course.title}
            </Link>
            <ChevronRight className="h-4 w-4 text-emerald-700" />
            <span className="text-slate-600">{activeChapter.title}</span>
            <ChevronRight className="h-4 w-4 text-slate-400" />
            <span className="text-slate-600">{activeLesson.title}</span>
          </nav>

          <div className="mb-6">
            <h1 className="text-3xl font-extrabold tracking-normal text-slate-950 md:text-4xl">{course.title}</h1>
            <p className="mt-3 text-base font-medium text-slate-600 md:text-lg">
              {activeChapter.title} <span className="px-2 text-slate-400">•</span> Lesson {lessonNumber} of{' '}
              {activeChapter.lessons.length}
            </p>
          </div>

          <VideoMock chapterTitle={activeChapter.title} lessonTitle={lessonTitle} />

          <section className="mt-6 rounded-xl border border-slate-100 bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.06)] md:p-6">
            <div className="grid gap-6 md:grid-cols-[96px_minmax(0,1fr)_auto] md:items-center">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[conic-gradient(#059669_0_65%,#d8f3e6_65%_100%)]">
                <div className="flex h-[74px] w-[74px] items-center justify-center rounded-full bg-white text-lg font-extrabold text-emerald-700">
                  65%
                </div>
              </div>
              <div className="min-w-0">
                <h2 className="text-lg font-extrabold text-slate-950">Your Progress in this Course</h2>
                <p className="mt-2 text-base font-medium text-slate-600">4 of 6 chapters completed</p>
                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[65%] rounded-full bg-emerald-600" />
                </div>
              </div>
              <p className="text-base font-extrabold text-emerald-700">65% Complete</p>
            </div>
          </section>

          <section className="mt-7">
            <div className="flex flex-wrap gap-6 border-b border-slate-200">
              {tabs.map((tab) => (
                <button
                  key={tab.label}
                  className={`flex h-14 items-center gap-3 border-b-2 px-4 text-sm font-bold transition ${
                    tab.active
                      ? 'border-emerald-600 text-emerald-700'
                      : 'border-transparent text-slate-600 hover:text-emerald-700'
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  {tab.label}
                </button>
              ))}
            </div>

            <article className="px-1 py-8">
              <h2 className="text-lg font-extrabold text-slate-950">About this lesson</h2>
              <p className="mt-5 max-w-[830px] text-lg leading-8 text-slate-600">
                In this lesson, we&apos;ll learn about the basic operations of a stack including Push and Pop, and how
                they work with examples.
              </p>
            </article>
          </section>
        </section>

        <CourseContents courseId={courseId} lessonId={lessonId} />
      </div>
    </main>
  );
}

function CourseTopNav() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-100 bg-white/95 px-4 shadow-sm sm:px-5 md:h-24 md:px-10 xl:px-14">
      <Link href="/student/dashboard" className="flex items-center gap-4">
        <Image
          src="/Tashkeel_Logo-removebg-preview.png"
          alt="Tashkeel"
          width={54}
          height={54}
          className="h-12 w-12 object-contain"
        />
        <span className="text-2xl font-extrabold tracking-normal text-slate-950 sm:text-3xl">Tashkeel</span>
      </Link>

      <div className="flex items-center gap-4 sm:gap-6">
        <button className="relative rounded-full p-2 text-slate-800 transition hover:bg-slate-100">
          <Bell className="h-6 w-6" />
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-orange-500 ring-2 ring-white" />
        </button>
        <div className="hidden items-center gap-4 sm:flex">
          <div
            aria-label="John Doe"
            className="h-12 w-12 rounded-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120&h=120')",
            }}
          />
          <span className="text-base font-semibold text-slate-800">John Doe</span>
          <ChevronDown className="h-5 w-5 text-slate-800" />
        </div>
      </div>
    </header>
  );
}

function VideoMock({ chapterTitle, lessonTitle }: { chapterTitle: string; lessonTitle: string }) {
  return (
    <section className="relative aspect-video min-h-[220px] w-full max-w-full overflow-hidden rounded-xl bg-[#04251f] shadow-[0_18px_34px_rgba(15,23,42,0.16)] sm:min-h-[280px] lg:min-h-[320px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_48%,rgba(16,185,129,0.22),transparent_33%),linear-gradient(135deg,#021d1b_0%,#06372f_58%,#021916_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 to-transparent" />

      <div className="absolute left-[9%] top-[18%] sm:top-[23%]">
        <p className="text-sm font-extrabold uppercase tracking-normal text-emerald-500 sm:text-xl">
          {chapterTitle.split(':')[0]}
        </p>
        <h2 className="mt-4 max-w-[260px] text-3xl font-extrabold leading-tight tracking-normal text-white drop-shadow sm:mt-6 sm:max-w-[360px] sm:text-5xl md:text-6xl">
          {lessonTitle}
        </h2>
        <div className="mt-5 h-1 w-20 rounded-full bg-emerald-500 sm:mt-9 sm:w-32" />
      </div>

      <div className="absolute right-[14%] top-[21%] hidden h-[280px] w-[380px] md:block">
        <div className="absolute left-0 top-16 flex items-center gap-3 text-2xl font-extrabold text-white">
          Top
          <div className="h-[2px] w-16 bg-white" />
          <ChevronRight className="h-8 w-8" />
        </div>
        <div className="absolute right-3 top-0 text-2xl font-extrabold text-white">Push()</div>
        <div className="absolute right-[-38px] bottom-16 text-2xl font-extrabold text-white">Pop()</div>
        <div className="absolute right-28 top-2 h-20 w-28 rounded-full border-l-[18px] border-t-[18px] border-emerald-500" />
        <div className="absolute right-[105px] top-[60px] h-0 w-0 border-l-[17px] border-r-[17px] border-t-[26px] border-l-transparent border-r-transparent border-t-emerald-500" />
        <div className="absolute bottom-16 right-8 h-24 w-28 rounded-full border-b-[18px] border-r-[18px] border-emerald-500" />
        <div className="absolute bottom-[86px] right-[18px] h-0 w-0 border-b-[31px] border-l-[18px] border-r-[18px] border-b-emerald-500 border-l-transparent border-r-transparent" />
        <div className="absolute bottom-6 left-[138px]">
          {[1, 2, 3, 4].map((value) => (
            <div
              key={value}
              className="relative -mt-1 flex h-[58px] w-[205px] items-center justify-center border border-emerald-950/20 bg-emerald-700/80 text-3xl font-extrabold text-white shadow-inner first:rounded-t-[50%] last:rounded-b-[50%]"
              style={{ zIndex: value }}
            >
              <div className="absolute -top-[17px] h-[34px] w-full rounded-[50%] border border-emerald-300/20 bg-emerald-500/40" />
              <span className="relative">{5 - value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex min-w-0 items-center gap-3 text-white sm:bottom-6 sm:left-8 sm:right-8 sm:gap-6">
        <Play className="h-6 w-6 shrink-0 fill-current sm:h-7 sm:w-7" />
        <SkipForward className="hidden h-6 w-6 shrink-0 fill-current sm:block" />
        <Volume2 className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
        <span className="shrink-0 whitespace-nowrap text-xs font-semibold sm:text-base">18:30 / 28:45</span>
        <div className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-white/25 sm:min-w-[120px]">
          <div className="h-full w-[48%] rounded-full bg-emerald-500" />
        </div>
        <span className="hidden text-base font-semibold sm:inline">1.25x</span>
        <Settings className="hidden h-6 w-6 sm:block" />
        <Gauge className="hidden h-6 w-6 sm:block" />
        <Expand className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
      </div>
    </section>
  );
}

function CourseContents({ courseId, lessonId }: { courseId: string; lessonId: string }) {
  const activeChapterId = useMemo(
    () => chapterRows.find((chapter) => chapter.lessons.some((lesson) => lesson.id === lessonId))?.id ?? chapterRows[3].id,
    [lessonId]
  );
  const [openChapterIds, setOpenChapterIds] = useState<string[]>([activeChapterId]);

  const toggleChapter = (chapterId: string) => {
    setOpenChapterIds((current) =>
      current.includes(chapterId) ? current.filter((id) => id !== chapterId) : [...current, chapterId]
    );
  };

  return (
    <aside className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_14px_34px_rgba(15,23,42,0.08)] xl:sticky xl:top-8 xl:mt-[164px] xl:self-start">
      <div className="flex items-start justify-between border-b border-slate-100 px-8 py-7">
        <div>
          <h2 className="text-xl font-extrabold text-slate-950">Course Contents</h2>
          <p className="mt-2 text-base font-medium text-slate-600">6 Chapters <span className="px-1">•</span> 24 Lessons</p>
        </div>
        <ChevronDown className="mt-2 h-5 w-5 rotate-180 text-slate-700" />
      </div>

      <div className="divide-y divide-slate-100">
        {chapterRows.map((chapter) => {
          const expanded = openChapterIds.includes(chapter.id);

          return (
          <div key={chapter.title}>
            <button
              type="button"
              onClick={() => toggleChapter(chapter.id)}
              aria-expanded={expanded}
              className="flex min-h-[78px] w-full items-center gap-4 px-8 text-left transition hover:bg-slate-50"
            >
              <StatusIcon done={chapter.complete} collapsed={!expanded && !chapter.complete} />
              <h3 className="min-w-0 flex-1 text-base font-extrabold text-slate-950">{chapter.title}</h3>
              <span className="text-base font-extrabold text-emerald-700">{chapter.progress}</span>
              {expanded ? (
                <ChevronDown className="h-5 w-5 rotate-180 text-emerald-700" />
              ) : (
                <ChevronDown className="h-5 w-5 text-slate-700" />
              )}
            </button>

            {expanded && (
              <div>
                {chapter.lessons.map((lesson) => (
                  <Link
                    key={lesson.id}
                    href={`/student/courses/${courseId}/lessons/${lesson.id}`}
                    className={`grid min-h-[66px] grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-4 px-10 text-base font-semibold transition ${
                      lesson.id === lessonId
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-700'
                    }`}
                  >
                    {lesson.state === 'done' && lesson.id !== lessonId && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    )}
                    {lesson.id === lessonId && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-700 text-white">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                      </span>
                    )}
                    {lesson.state === 'upcoming' && <Circle className="h-5 w-5 text-slate-500" />}
                    <span className="truncate">{lesson.title}</span>
                    <span className={lesson.id === lessonId ? 'text-emerald-800' : 'text-slate-600'}>{lesson.duration}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )})}
      </div>
    </aside>
  );
}

function StatusIcon({ done, collapsed }: { done: boolean; collapsed: boolean }) {
  if (done) {
    return (
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-600 text-emerald-700">
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  }

  if (collapsed) {
    return (
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
        <ChevronRight className="h-4 w-4" />
      </span>
    );
  }

  return <Circle className="h-5 w-5 shrink-0 text-slate-500" />;
}

function getCourse(courseId: string) {
  if (courseId === 'data-structures-cpp') {
    return { title: 'Data Structures in C++' };
  }

  const numericId = Number(courseId);
  const catalogCourse = courseCatalog.find((course) => course.id === numericId);

  return { title: catalogCourse?.title ?? 'Data Structures in C++' };
}



