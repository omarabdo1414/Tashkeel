import { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <header className={'border-b bg-white p-4 shadow-sm sm:p-6'}>
      <div className={'flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center'}>
        <div>
          <h1 className={'text-2xl font-bold text-gray-900'}>{title}</h1>
          {subtitle ? <p className={'mt-1 text-gray-600'}>{subtitle}</p> : null}
        </div>
        {actions ? <div className={'flex w-full flex-wrap items-center gap-2 sm:w-auto'}>{actions}</div> : null}
      </div>
    </header>
  );
}
