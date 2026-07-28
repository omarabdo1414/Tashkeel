'use client';

import { TeacherErrorState } from '@/components/teacher/TeacherWorkspaceStates';

export default function TeacherWorkspaceError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <TeacherErrorState reset={reset} />;
}
