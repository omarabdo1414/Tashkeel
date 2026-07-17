import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function TeacherPayrollPage() {
  return (
    <RoutePlaceholder
      area="Teacher"
      title="Payroll"
      route="/teacher/payroll"
      componentName="TeacherPayrollPage"
      description="Show monthly earnings, payout status, payment method, and teaching-hour records."
      backHref="/teacher/dashboard"
    />
  );
}
