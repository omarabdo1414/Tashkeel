'use client';

import OperationalState from '@/components/shared/OperationalState';

export default function ModeratorError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <OperationalState
      kind={'error'}
      title={'Unable to load the moderation workspace'}
      message={'The moderation data could not be loaded. Retry the request, or return to the dashboard.'}
      onRetry={reset}
    />
  );
}
