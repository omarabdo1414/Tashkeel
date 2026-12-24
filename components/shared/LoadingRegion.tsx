import type { ReactNode } from 'react';

export default function LoadingRegion({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <span role="status" className="sr-only">{label}</span>
      <div aria-hidden="true">{children}</div>
    </>
  );
}
