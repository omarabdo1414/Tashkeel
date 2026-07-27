'use client';

import { ReactNode } from 'react';
import { AlertCircle, Inbox, LoaderCircle, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type OperationalStateProps =
  | { kind: 'loading'; label: string }
  | { kind: 'empty'; title: string; description: string; action?: ReactNode }
  | { kind: 'error'; title: string; message: string; onRetry?: () => void }
  | { kind: 'forbidden'; title?: string; description?: string };

export default function OperationalState(props: OperationalStateProps) {
  if (props.kind === 'loading') {
    return (
      <section
        className={'flex min-h-48 flex-col items-center justify-center gap-3 rounded-lg border bg-white p-8 text-center'}
        role={'status'}
        aria-live={'polite'}
      >
        <LoaderCircle className={'h-8 w-8 animate-spin text-green-600'} aria-hidden={'true'} />
        <p className={'text-sm font-medium text-gray-700'}>{props.label}</p>
      </section>
    );
  }

  if (props.kind === 'empty') {
    return (
      <section className={'flex min-h-48 flex-col items-center justify-center rounded-lg border bg-white p-8 text-center'}>
        <Inbox className={'mb-3 h-9 w-9 text-gray-400'} aria-hidden={'true'} />
        <h2 className={'text-lg font-semibold text-gray-900'}>{props.title}</h2>
        <p className={'mt-1 max-w-lg text-sm text-gray-600'}>{props.description}</p>
        {props.action ? <div className={'mt-5'}>{props.action}</div> : null}
      </section>
    );
  }

  if (props.kind === 'error') {
    return (
      <section
        className={'flex min-h-48 flex-col items-center justify-center rounded-lg border border-red-200 bg-white p-8 text-center'}
        role={'alert'}
      >
        <AlertCircle className={'mb-3 h-9 w-9 text-red-600'} aria-hidden={'true'} />
        <h2 className={'text-lg font-semibold text-gray-900'}>{props.title}</h2>
        <p className={'mt-1 max-w-lg text-sm text-gray-600'}>{props.message}</p>
        {props.onRetry ? <Button className={'mt-5'} type={'button'} onClick={props.onRetry}>Try again</Button> : null}
      </section>
    );
  }

  return (
    <section
      className={'flex min-h-48 flex-col items-center justify-center rounded-lg border border-orange-200 bg-white p-8 text-center'}
      role={'alert'}
    >
      <ShieldAlert className={'mb-3 h-9 w-9 text-orange-600'} aria-hidden={'true'} />
      <h2 className={'text-lg font-semibold text-gray-900'}>{props.title ?? 'Access restricted'}</h2>
      <p className={'mt-1 max-w-lg text-sm text-gray-600'}>
        {props.description ?? 'You do not have permission to view this dashboard area.'}
      </p>
    </section>
  );
}
