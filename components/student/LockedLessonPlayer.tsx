'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Lock } from 'lucide-react';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { localizedHref } from '@/lib/i18n/messages';

export default function LockedLessonPlayer({ lessonId, reason, iconSize }: {
  lessonId: string;
  reason: 'previewEnrollmentRequired' | 'previousLessonsRequired';
  iconSize?: number;
}) {
  const locale = useLocale();
  const t = useT();
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-neutral-900">
      {!failed && (
        <Image
          src={localizedHref(locale, `/api/recordings/${lessonId}/poster`)}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 1024px) 100vw, 840px"
          className="object-contain"
          onError={() => setFailed(true)}
        />
      )}
      <div className="absolute inset-0 grid place-items-center bg-black/45 p-4 text-center text-white" role="status">
        <div className="flex max-w-sm flex-col items-center gap-2">
          <span className="grid size-10 place-items-center rounded-full bg-white text-neutral-900 sm:size-14">
            <Lock size={iconSize} className={iconSize === undefined ? 'size-5 sm:size-6' : 'shrink-0'} aria-hidden="true" />
          </span>
          <p className="text-sm font-medium">{t(`learningPilot.${reason}`)}</p>
        </div>
      </div>
    </div>
  );
}
