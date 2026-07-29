import { BellRing, CircleDollarSign, GraduationCap, ShieldCheck } from 'lucide-react';
import AdminPageHeading from '@/components/features/admin/AdminPageHeading';
import AdminPreviewBadge from '@/components/features/admin/AdminPreviewBadge';
import type { AdminSettingsPreview } from '@/types/admin';

export default function AdminSettingsPanel({ settings }: { settings: AdminSettingsPreview }): JSX.Element {
  return (
    <div className={'space-y-6'}>
      <AdminPageHeading
        eyebrow={'Configuration'}
        title={'Platform settings'}
        description={'Inspect the current enrollment, moderation, notification, and payout configuration in a safe preview.'}
        actions={<AdminPreviewBadge />}
      />

      <div role={'alert'} className={'alert alert-info alert-soft items-start'}>
        <ShieldCheck className={'mt-0.5 h-5 w-5 shrink-0'} aria-hidden={'true'} />
        <div>
          <p className={'font-bold'}>Preview only — these settings are not connected to platform persistence.</p>
          <p className={'mt-1 text-sm'}>Controls below show fixture values and cannot be changed.</p>
        </div>
      </div>

      <section className={'grid grid-cols-1 gap-4 lg:grid-cols-2'} aria-label={'Platform settings preview'}>
        <article className={'card card-border bg-base-100 shadow-sm'}>
          <div className={'card-body gap-5'}>
            <div className={'flex items-start gap-3'}>
              <span className={'grid h-10 w-10 shrink-0 place-items-center rounded-box bg-base-200'}>
                <GraduationCap className={'h-5 w-5 text-base-content/65'} aria-hidden={'true'} />
              </span>
              <div>
                <h2 className={'card-title text-base'}>Enrollment</h2>
                <p className={'mt-1 text-sm leading-5 text-base-content/55'}>Choose how learners gain access to courses.</p>
              </div>
            </div>
            <fieldset className={'fieldset'}>
              <legend className={'fieldset-legend'}>Enrollment mode</legend>
              <select className={'select w-full'} defaultValue={settings.enrollmentMode} disabled>
                <option value={'OPEN'}>Open enrollment</option>
                <option value={'APPROVAL_REQUIRED'}>Approval required</option>
              </select>
              <p className={'label'}>
                {settings.enrollmentMode === 'OPEN'
                  ? 'Learners can join courses without administrator approval.'
                  : 'Learners need administrator approval before joining a course.'}
              </p>
            </fieldset>
          </div>
        </article>

        <article className={'card card-border bg-base-100 shadow-sm'}>
          <div className={'card-body gap-5'}>
            <div className={'flex items-start gap-3'}>
              <span className={'grid h-10 w-10 shrink-0 place-items-center rounded-box bg-base-200'}>
                <ShieldCheck className={'h-5 w-5 text-base-content/65'} aria-hidden={'true'} />
              </span>
              <div>
                <h2 className={'card-title text-base'}>Moderation</h2>
                <p className={'mt-1 text-sm leading-5 text-base-content/55'}>Review platform submissions before they become visible.</p>
              </div>
            </div>
            <fieldset className={'fieldset'}>
              <legend className={'fieldset-legend'}>Content moderation</legend>
              <label className={'flex items-center justify-between gap-4 rounded-box border border-base-300 px-4 py-3'}>
                <span>
                  <span className={'block text-sm font-semibold text-base-content'}>Moderation checks</span>
                  <span className={'mt-1 block text-xs text-base-content/55'}>Require review for submitted course content.</span>
                </span>
                <input type={'checkbox'} className={'toggle'} checked={settings.moderationEnabled} disabled readOnly />
              </label>
            </fieldset>
          </div>
        </article>

        <article className={'card card-border bg-base-100 shadow-sm'}>
          <div className={'card-body gap-5'}>
            <div className={'flex items-start gap-3'}>
              <span className={'grid h-10 w-10 shrink-0 place-items-center rounded-box bg-base-200'}>
                <BellRing className={'h-5 w-5 text-base-content/65'} aria-hidden={'true'} />
              </span>
              <div>
                <h2 className={'card-title text-base'}>Notifications</h2>
                <p className={'mt-1 text-sm leading-5 text-base-content/55'}>Control routine summaries sent to administrators.</p>
              </div>
            </div>
            <fieldset className={'fieldset'}>
              <legend className={'fieldset-legend'}>Administrator digest</legend>
              <label className={'flex items-center justify-between gap-4 rounded-box border border-base-300 px-4 py-3'}>
                <span>
                  <span className={'block text-sm font-semibold text-base-content'}>Weekly digest</span>
                  <span className={'mt-1 block text-xs text-base-content/55'}>Summarize enrollment and moderation activity each week.</span>
                </span>
                <input type={'checkbox'} className={'toggle'} checked={settings.weeklyDigestEnabled} disabled readOnly />
              </label>
            </fieldset>
          </div>
        </article>

        <article className={'card card-border bg-base-100 shadow-sm'}>
          <div className={'card-body gap-5'}>
            <div className={'flex items-start gap-3'}>
              <span className={'grid h-10 w-10 shrink-0 place-items-center rounded-box bg-base-200'}>
                <CircleDollarSign className={'h-5 w-5 text-base-content/65'} aria-hidden={'true'} />
              </span>
              <div>
                <h2 className={'card-title text-base'}>Payouts</h2>
                <p className={'mt-1 text-sm leading-5 text-base-content/55'}>Set the scheduled day for monthly teacher payouts.</p>
              </div>
            </div>
            <fieldset className={'fieldset'}>
              <legend className={'fieldset-legend'}>Monthly payout day</legend>
              <label className={'input w-full'}>
                <span className={'label'}>Day</span>
                <input type={'number'} min={1} max={31} value={settings.payoutDay} disabled readOnly />
              </label>
              <p className={'label'}>Payouts are scheduled for day {settings.payoutDay} of each month.</p>
            </fieldset>
          </div>
        </article>
      </section>
    </div>
  );
}
