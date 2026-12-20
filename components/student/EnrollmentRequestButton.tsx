'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ClipboardPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useT } from '@/components/i18n/LocaleProvider';
import { requestEnrollment } from '@/lib/learning/request-enrollment';

export default function EnrollmentRequestButton({ courseId }: { courseId: string }) {
  const t = useT();
  const router = useRouter();
  const [state, setState] = useState<'idle' | 'saving' | Awaited<ReturnType<typeof requestEnrollment>>>('idle');
  const error = { setup: 'setupRequired', student: 'studentRequired', unavailable: 'courseUnavailable', failed: 'error', revoked: 'revoked' } as const;
  const errorKey = state in error ? error[state as keyof typeof error] : null;
  return (
    <div className="min-w-0">
      <Button className="h-auto min-h-10 w-full gap-2 whitespace-normal bg-primary-strong px-4 hover:bg-primary-strong/90 sm:w-auto" type="button" disabled={state === 'saving' || state === 'sent'} onClick={async () => {
        setState('saving');
        const result = await requestEnrollment(courseId).catch(() => 'failed' as const);
        setState(result);
        if (result === 'sent') router.refresh();
      }}>
        <ClipboardPlus className="size-4 shrink-0" aria-hidden="true" />
        {t(state === 'saving' ? 'auth.saving' : state === 'sent' ? 'booking.pending_review' : 'booking.request')}
      </Button>
      {errorKey && <p role="alert" className="mt-3 border-s-2 border-destructive/40 ps-3 text-sm text-destructive">{t('booking.' + errorKey)}</p>}
    </div>
  );
}
