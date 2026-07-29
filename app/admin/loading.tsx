const skeletonCards = ['Platform overview', 'Operational activity', 'Recent updates'];

export default function AdminLoading() {
  return (
    <section aria-label={'Loading admin workspace'} aria-busy={'true'} className={'space-y-6'}>
      <div className={'space-y-3'}>
        <div className={'skeleton h-8 w-48'} />
        <div className={'skeleton h-4 w-80 max-w-full'} />
      </div>
      <div className={'grid gap-4 sm:grid-cols-2 xl:grid-cols-3'}>
        {skeletonCards.map((label) => (
          <article key={label} className={'rounded-box border border-base-300 bg-base-100 p-5 shadow-sm'}>
            <span className={'sr-only'}>Loading {label}</span>
            <div className={'skeleton h-4 w-28'} />
            <div className={'skeleton mt-5 h-8 w-20'} />
            <div className={'skeleton mt-4 h-3 w-full'} />
          </article>
        ))}
      </div>
    </section>
  );
}
