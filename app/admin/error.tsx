'use client';

export default function AdminError({
  unstable_retry,
}: {
  unstable_retry: () => void;
}) {
  return (
    <section role={'alert'} className={'rounded-box border border-error/30 bg-base-100 p-6 shadow-sm'}>
      <h2 className={'text-lg font-bold'}>Unable to load this admin workspace</h2>
      <p className={'mt-2 text-sm text-base-content/70'}>Please retry the request. If the issue continues, contact a platform administrator.</p>
      <button type={'button'} className={'btn btn-primary btn-sm mt-5'} onClick={() => unstable_retry()}>
        Retry
      </button>
    </section>
  );
}
