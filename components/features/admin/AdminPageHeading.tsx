import type { ReactNode } from 'react';

export default function AdminPageHeading(props: {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
}): JSX.Element {
  const { eyebrow, title, description, actions } = props;

  return (
    <header className={'flex flex-col justify-between gap-4 sm:flex-row sm:items-start'}>
      <div className={'max-w-3xl'}>
        {eyebrow ? (
          <p className={'mb-2 text-xs font-bold uppercase tracking-[0.18em] text-base-content/55'}>
            {eyebrow}
          </p>
        ) : null}
        <h1 className={'text-2xl font-black tracking-tight text-base-content sm:text-3xl'}>{title}</h1>
        <p className={'mt-2 text-sm leading-6 text-base-content/65 sm:text-base'}>{description}</p>
      </div>
      {actions ? <div className={'shrink-0 sm:pt-1'}>{actions}</div> : null}
    </header>
  );
}
