import type {
  AccountStatus,
  ModerationStatus,
  StatusPresentation,
} from '../../types/dashboard';

type DashboardStatus = AccountStatus | ModerationStatus;

const statusPresentations: Record<DashboardStatus, StatusPresentation> = {
  PENDING: { label: 'Pending', tone: 'warning' },
  ACTIVE: { label: 'Active', tone: 'success' },
  SUSPENDED: { label: 'Suspended', tone: 'destructive' },
  DISABLED: { label: 'Disabled', tone: 'neutral' },
  IN_REVIEW: { label: 'In review', tone: 'warning' },
  CHANGES_REQUESTED: { label: 'Changes requested', tone: 'warning' },
  APPROVED: { label: 'Approved', tone: 'success' },
  REJECTED: { label: 'Rejected', tone: 'destructive' },
  ESCALATED: { label: 'Escalated', tone: 'warning' },
};

export function getStatusPresentation(status: string): StatusPresentation {
  const presentation = statusPresentations[status as DashboardStatus];

  if (!presentation) {
    throw new Error(`Unknown dashboard status: ${status}`);
  }

  return presentation;
}
