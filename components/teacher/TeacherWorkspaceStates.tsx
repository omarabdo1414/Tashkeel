'use client';

import { useT } from '@/components/i18n/LocaleProvider';
import OperationalState from '@/components/shared/OperationalState';
import { Button } from '@/components/ui/button';

export function TeacherErrorState({ reset }: { reset: () => void }) {
  const t = useT();
  return (
    <div className="space-y-4 text-center">
      <OperationalState kind="error" title={t('instructor.error')} message={t('common.tryAgainLater')} />
      <Button type="button" onClick={reset} className="hover:bg-primary-strong">{t('learningPilot.retry')}</Button>
    </div>
  );
}
