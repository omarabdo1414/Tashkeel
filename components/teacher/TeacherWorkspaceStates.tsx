'use client';

import { useT } from '@/components/i18n/LocaleProvider';
import { LoaderCircle } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import { Button } from '@/components/ui/button';

export function TeacherWorkspaceSkeleton() {
  const t = useT();
  return (
    <div className="flex min-h-40 items-center justify-center gap-3 text-sm text-secondary" role="status">
      <LoaderCircle className="size-5 text-primary motion-safe:animate-spin" aria-hidden="true" />
      {t('instructor.loading')}
    </div>
  );
}

export function TeacherErrorState({ reset }: { reset: () => void }) {
  const t = useT();
  return (
    <div className="space-y-4 text-center">
      <OperationalState kind="error" title={t('instructor.error')} message={t('common.tryAgainLater')} />
      <Button type="button" onClick={reset} className="hover:bg-primary-strong">{t('learningPilot.retry')}</Button>
    </div>
  );
}
