'use client';

import { Button } from '@/components/ui/button';
import { useT } from '@/components/i18n/LocaleProvider';

export default function WorkspaceError({ reset, unstable_retry }: { reset?: () => void; unstable_retry?: () => void }) {
  const t = useT();
  const retry = unstable_retry ?? reset;
  return (
    <section role="alert" className="space-y-3 rounded-xl border bg-card p-5">
      <h2 className="font-semibold text-destructive">{t('staff.error')}</h2>
      {retry && <Button size="sm" onClick={retry}>{t('workspace.retry')}</Button>}
    </section>
  );
}
