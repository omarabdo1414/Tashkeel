const toneClasses = {
  neutral: 'badge-neutral',
  success: 'badge-success',
  warning: 'badge-warning',
  error: 'badge-error',
  info: 'badge-info',
} as const;

export default function AdminStatusBadge(props: {
  label: string;
  tone: 'neutral' | 'success' | 'warning' | 'error' | 'info';
}): JSX.Element {
  const { label, tone } = props;

  return <span className={`badge badge-soft badge-sm font-semibold ${toneClasses[tone]}`}>{label}</span>;
}
