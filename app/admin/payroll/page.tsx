import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function AdminPayrollPage() {
  return (
    <RoutePlaceholder
      area="Admin"
      title="Payroll"
      route="/admin/payroll"
      componentName="AdminPayrollPage"
      description="Review teacher payout records, payment status, hours, and payroll exports."
      backHref="/admin"
    />
  );
}
