import type { LucideIcon } from 'lucide-react';

const toneStyles = {
  base: 'border-base-300 bg-base-200 text-base-content/65',
  success: 'border-success/25 bg-success/10 text-success',
  warning: 'border-warning/25 bg-warning/10 text-warning',
  error: 'border-error/25 bg-error/10 text-error',
  info: 'border-info/25 bg-info/10 text-info',
  accent: 'border-accent/25 bg-accent/10 text-accent',
} as const;

export default function AdminMetricCard(props: {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  tone?: 'base' | 'success' | 'warning' | 'error' | 'info' | 'accent';
}): JSX.Element {
  const { label, value, detail, icon: Icon, tone = 'base' } = props;

  return (
    <article className={'card card-border bg-base-100 shadow-sm'}>
      <div className={'card-body gap-4 p-5'}>
        <div className={'flex items-start justify-between gap-3'}>
          <p className={'text-sm font-semibold text-base-content/65'}>{label}</p>
          <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border ${toneStyles[tone]}`}>
            <Icon className={'h-4.5 w-4.5'} aria-hidden={'true'} />
          </span>
        </div>
        <div>
          <p className={'text-2xl font-black tracking-tight text-base-content'}>{value}</p>
          <p className={'mt-1 text-xs leading-5 text-base-content/55'}>{detail}</p>
        </div>
      </div>
    </article>
  );
}
