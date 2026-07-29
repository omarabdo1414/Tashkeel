'use client';

import { BadgeCheck, Clock3, TriangleAlert, WalletCards } from 'lucide-react';
import { useState } from 'react';
import AdminMetricCard from '@/components/features/admin/AdminMetricCard';
import AdminPageHeading from '@/components/features/admin/AdminPageHeading';
import AdminPreviewBadge from '@/components/features/admin/AdminPreviewBadge';
import AdminStatusBadge from '@/components/features/admin/AdminStatusBadge';
import type { AdminPayrollPreview } from '@/types/admin';

const payoutStatusDetails = {
  PAID: { label: 'Paid', tone: 'success' },
  PENDING: { label: 'Pending', tone: 'warning' },
  FAILED: { label: 'Failed', tone: 'error' },
} as const;

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
});

function formatPayoutDate(payoutAt?: string): string {
  return payoutAt ? dateFormatter.format(new Date(payoutAt)) : 'Not paid';
}

export default function AdminPayrollOverview({
  payouts,
}: {
  payouts: AdminPayrollPreview[];
}): JSX.Element {
  const [period, setPeriod] = useState('ALL');
  const [status, setStatus] = useState<AdminPayrollPreview['status'] | 'ALL'>('ALL');

  const periodOptions = Array.from(new Set(payouts.map((payout) => payout.period))).sort();
  const filteredPayouts = payouts.filter(
    (payout) =>
      (period === 'ALL' || payout.period === period) &&
      (status === 'ALL' || payout.status === status),
  );
  const grossPayout = payouts.reduce((total, payout) => total + payout.grossAmount, 0);
  const pendingAmount = payouts
    .filter((payout) => payout.status === 'PENDING')
    .reduce((total, payout) => total + payout.grossAmount, 0);
  const paidRecords = payouts.filter((payout) => payout.status === 'PAID').length;
  const failedRecords = payouts.filter((payout) => payout.status === 'FAILED').length;

  return (
    <div className={'space-y-6'}>
      <AdminPageHeading
        eyebrow={'Finance'}
        title={'Payout ledger'}
        description={'Preview teacher payouts by period and status without changing or retrying any record.'}
        actions={<AdminPreviewBadge />}
      />

      <section className={'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'} aria-label={'Payout metrics'}>
        <AdminMetricCard
          label={'Gross payout'}
          value={currencyFormatter.format(grossPayout)}
          detail={'Across all preview records'}
          icon={WalletCards}
          tone={'accent'}
        />
        <AdminMetricCard
          label={'Pending amount'}
          value={currencyFormatter.format(pendingAmount)}
          detail={'Awaiting payout in this preview'}
          icon={Clock3}
          tone={'warning'}
        />
        <AdminMetricCard
          label={'Paid records'}
          value={paidRecords}
          detail={'Records with a payout date'}
          icon={BadgeCheck}
          tone={'success'}
        />
        <AdminMetricCard
          label={'Failed records'}
          value={failedRecords}
          detail={'Shown for review only'}
          icon={TriangleAlert}
          tone={'error'}
        />
      </section>

      <section className={'card card-border bg-base-100 shadow-sm'} aria-labelledby={'payout-records-heading'}>
        <div className={'card-body gap-0 p-0'}>
          <div className={'border-b border-base-300 px-5 py-4'}>
            <h2 id={'payout-records-heading'} className={'font-bold text-base-content'}>Payout records</h2>
            <p className={'mt-1 text-xs text-base-content/55'}>
              {filteredPayouts.length} of {payouts.length} preview records
            </p>
          </div>

          <div className={'grid grid-cols-1 gap-4 border-b border-base-300 bg-base-200/55 p-5 md:grid-cols-2'}>
            <div className={'space-y-2'}>
              <label htmlFor={'payout-period'} className={'text-xs font-bold text-base-content/70'}>Payout period</label>
              <select
                id={'payout-period'}
                className={'select w-full bg-base-100'}
                value={period}
                onChange={(event) => setPeriod(event.target.value)}
              >
                <option value={'ALL'}>All periods</option>
                {periodOptions.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div className={'space-y-2'}>
              <label htmlFor={'payout-status'} className={'text-xs font-bold text-base-content/70'}>Payout status</label>
              <select
                id={'payout-status'}
                className={'select w-full bg-base-100'}
                value={status}
                onChange={(event) => setStatus(event.target.value as AdminPayrollPreview['status'] | 'ALL')}
              >
                <option value={'ALL'}>All statuses</option>
                <option value={'PAID'}>Paid</option>
                <option value={'PENDING'}>Pending</option>
                <option value={'FAILED'}>Failed</option>
              </select>
            </div>
            <p className={'text-xs leading-5 text-base-content/50 md:col-span-2'}>
              These local filters change the preview records shown below only.
            </p>
          </div>

          {filteredPayouts.length === 0 ? (
            <div className={'grid min-h-52 place-items-center px-5 py-10 text-center'}>
              <div>
                <p className={'font-bold text-base-content'}>No payouts match these filters</p>
                <p className={'mt-1 text-sm text-base-content/55'}>Choose a different payout period or status.</p>
              </div>
            </div>
          ) : (
            <>
              <div className={'hidden lg:block'}>
                <div className={'overflow-x-auto'}>
                  <table className={'table'}>
                    <caption className={'sr-only'}>Teacher payout ledger preview</caption>
                    <thead>
                      <tr>
                        <th>Teacher</th>
                        <th>Period</th>
                        <th className={'text-right'}>Gross amount</th>
                        <th>Status</th>
                        <th>Payout date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPayouts.map((payout) => {
                        const statusDetail = payoutStatusDetails[payout.status];

                        return (
                          <tr key={payout.id}>
                            <td className={'min-w-56 max-w-sm'}>
                              <p className={'break-words font-semibold text-base-content'}>{payout.teacherName}</p>
                            </td>
                            <td className={'whitespace-nowrap text-base-content/70'}>{payout.period}</td>
                            <td className={'text-right font-semibold tabular-nums text-base-content'}>
                              {currencyFormatter.format(payout.grossAmount)}
                            </td>
                            <td><AdminStatusBadge label={statusDetail.label} tone={statusDetail.tone} /></td>
                            <td className={'whitespace-nowrap text-base-content/60'}>{formatPayoutDate(payout.payoutAt)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className={'grid gap-3 p-4 lg:hidden'}>
                {filteredPayouts.map((payout) => {
                  const statusDetail = payoutStatusDetails[payout.status];

                  return (
                    <article key={payout.id} className={'card card-border bg-base-100 shadow-none'}>
                      <div className={'card-body gap-4 p-4'}>
                        <div className={'flex items-start justify-between gap-3'}>
                          <div className={'min-w-0'}>
                            <h3 className={'break-words font-bold leading-5 text-base-content'}>{payout.teacherName}</h3>
                            <p className={'mt-1 text-xs text-base-content/55'}>{payout.period}</p>
                          </div>
                          <AdminStatusBadge label={statusDetail.label} tone={statusDetail.tone} />
                        </div>
                        <dl className={'grid grid-cols-2 gap-4 border-t border-base-300 pt-3 text-sm'}>
                          <div>
                            <dt className={'text-xs text-base-content/50'}>Gross amount</dt>
                            <dd className={'mt-1 font-semibold tabular-nums text-base-content'}>
                              {currencyFormatter.format(payout.grossAmount)}
                            </dd>
                          </div>
                          <div>
                            <dt className={'text-xs text-base-content/50'}>Payout date</dt>
                            <dd className={'mt-1 whitespace-nowrap font-semibold text-base-content'}>
                              {formatPayoutDate(payout.payoutAt)}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
