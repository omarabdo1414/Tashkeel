'use client';

import { Search, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import AdminPageHeading from '@/components/features/admin/AdminPageHeading';
import AdminPreviewBadge from '@/components/features/admin/AdminPreviewBadge';
import AdminStatusBadge from '@/components/features/admin/AdminStatusBadge';
import type { AdminAuditLogPreview } from '@/types/admin';

const riskDetails = {
  ROUTINE: { label: 'Routine', tone: 'success', markerClass: 'bg-success' },
  SENSITIVE: { label: 'Sensitive', tone: 'warning', markerClass: 'bg-warning' },
  HIGH: { label: 'High risk', tone: 'error', markerClass: 'bg-error' },
} as const;

const dateTimeFormatter = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

function AuditEventDetails({ entry }: { entry: AdminAuditLogPreview }): JSX.Element {
  const risk = riskDetails[entry.risk];

  return (
    <>
      <div className={'flex flex-wrap items-start justify-between gap-3'}>
        <div className={'min-w-0'}>
          <p className={'text-xs font-bold uppercase tracking-[0.14em] text-base-content/50'}>Action</p>
          <h3 className={'mt-1 break-words font-bold leading-6 text-base-content'}>{entry.action}</h3>
        </div>
        <AdminStatusBadge label={risk.label} tone={risk.tone} />
      </div>
      <dl className={'mt-4 grid gap-3 border-t border-base-300 pt-4 text-sm sm:grid-cols-2'}>
        <div>
          <dt className={'text-xs font-semibold text-base-content/50'}>Actor</dt>
          <dd className={'mt-1 break-words font-semibold text-base-content'}>{entry.actor}</dd>
        </div>
        <div>
          <dt className={'text-xs font-semibold text-base-content/50'}>Target</dt>
          <dd className={'mt-1 break-words font-semibold text-base-content'}>{entry.target}</dd>
        </div>
        <div>
          <dt className={'text-xs font-semibold text-base-content/50'}>Date and time</dt>
          <dd className={'mt-1 font-semibold text-base-content'}>{dateTimeFormatter.format(new Date(entry.occurredAt))}</dd>
        </div>
        <div>
          <dt className={'text-xs font-semibold text-base-content/50'}>Risk</dt>
          <dd className={'mt-1 font-semibold text-base-content'}>{risk.label}</dd>
        </div>
      </dl>
    </>
  );
}

export default function AdminAuditTimeline({ entries }: { entries: AdminAuditLogPreview[] }): JSX.Element {
  const [searchTerm, setSearchTerm] = useState('');
  const [risk, setRisk] = useState<AdminAuditLogPreview['risk'] | 'ALL'>('ALL');

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const chronologicalEntries = [...entries].sort(
    (left, right) => new Date(right.occurredAt).getTime() - new Date(left.occurredAt).getTime(),
  );
  const filteredEntries = chronologicalEntries.filter((entry) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      [entry.actor, entry.action, entry.target].some((value) => value.toLowerCase().includes(normalizedSearch));

    return matchesSearch && (risk === 'ALL' || entry.risk === risk);
  });

  return (
    <div className={'space-y-6'}>
      <AdminPageHeading
        eyebrow={'Governance'}
        title={'Audit Activity'}
        description={'Review who changed what, when it happened, and the risk level attached to each preview event.'}
        actions={<AdminPreviewBadge />}
      />

      <section className={'card card-border bg-base-100 shadow-sm'} aria-labelledby={'audit-events-heading'}>
        <div className={'card-body gap-0 p-0'}>
          <div className={'border-b border-base-300 px-5 py-4'}>
            <div className={'flex flex-wrap items-end justify-between gap-2'}>
              <div>
                <h2 id={'audit-events-heading'} className={'font-bold text-base-content'}>Event history</h2>
                <p className={'mt-1 text-xs text-base-content/55'}>
                  {filteredEntries.length} of {entries.length} preview events
                </p>
              </div>
              <p className={'text-xs font-semibold text-base-content/45'}>Newest event first</p>
            </div>
          </div>

          <div className={'grid grid-cols-1 gap-4 border-b border-base-300 bg-base-200/55 p-5 md:grid-cols-2'}>
            <div className={'space-y-2'}>
              <label htmlFor={'audit-search'} className={'text-xs font-bold text-base-content/70'}>Search audit activity</label>
              <label className={'input w-full items-center gap-2 bg-base-100'}>
                <Search className={'h-4 w-4 text-base-content/45'} aria-hidden={'true'} />
                <input
                  id={'audit-search'}
                  type={'search'}
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder={'Actor, action, or target'}
                  className={'grow'}
                />
              </label>
            </div>
            <div className={'space-y-2'}>
              <label htmlFor={'audit-risk'} className={'text-xs font-bold text-base-content/70'}>Risk level</label>
              <select
                id={'audit-risk'}
                className={'select w-full bg-base-100'}
                value={risk}
                onChange={(event) => setRisk(event.target.value as AdminAuditLogPreview['risk'] | 'ALL')}
              >
                <option value={'ALL'}>All risk levels</option>
                <option value={'ROUTINE'}>Routine</option>
                <option value={'SENSITIVE'}>Sensitive</option>
                <option value={'HIGH'}>High risk</option>
              </select>
            </div>
            <p className={'text-xs leading-5 text-base-content/50 md:col-span-2'}>
              These local filters change the preview events shown below only.
            </p>
          </div>

          {filteredEntries.length === 0 ? (
            <div className={'grid min-h-52 place-items-center px-5 py-10 text-center'}>
              <div>
                <ShieldCheck className={'mx-auto h-7 w-7 text-base-content/35'} aria-hidden={'true'} />
                <p className={'mt-3 font-bold text-base-content'}>
                  {entries.length === 0 ? 'No audit events to show' : 'No audit events match these filters'}
                </p>
                <p className={'mt-1 text-sm text-base-content/55'}>
                  {entries.length === 0
                    ? 'Preview events will appear here when audit data is provided.'
                    : 'Try a broader search or choose a different risk level.'}
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className={'hidden lg:block p-6'}>
                <ul className={'timeline timeline-vertical timeline-compact timeline-snap-icon'}>
                  {filteredEntries.map((entry, index) => {
                    const riskDetail = riskDetails[entry.risk];

                    return (
                      <li key={entry.id}>
                        {index > 0 ? <hr className={'bg-base-300'} /> : null}
                        <div className={'timeline-middle'} aria-hidden={'true'}>
                          <span className={`block h-3 w-3 rounded-full ring-4 ring-base-100 ${riskDetail.markerClass}`} />
                        </div>
                        <time
                          className={'timeline-start mr-5 w-44 py-5 text-right text-xs font-semibold text-base-content/55'}
                          dateTime={entry.occurredAt}
                        >
                          {dateTimeFormatter.format(new Date(entry.occurredAt))}
                        </time>
                        <article className={'timeline-end timeline-box my-5 w-full max-w-3xl border-base-300 bg-base-100 p-5 shadow-none'}>
                          <AuditEventDetails entry={entry} />
                        </article>
                        {index < filteredEntries.length - 1 ? <hr className={'bg-base-300'} /> : null}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className={'grid gap-3 p-4 lg:hidden'}>
                {filteredEntries.map((entry) => (
                  <article key={entry.id} className={'card card-border bg-base-100 shadow-none'}>
                    <div className={'card-body p-4'}>
                      <AuditEventDetails entry={entry} />
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
