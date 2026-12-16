import DataTable from '@/components/shared/DataTable';
import OperationalState from '@/components/shared/OperationalState';
import PageHeader from '@/components/shared/PageHeader';
import { getSupabaseServerClient } from '@/lib/auth/server';

export default async function AdminTracksPage() {
  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    return <OperationalState kind="error" title="Tracks unavailable" message="Supabase is not configured for this application." />;
  }
  const { data: tracks, error } = await supabase
    .from('tracks')
    .select('id,title,slug,status,price_egp')
    .order('title');
  if (error) {
    return <OperationalState kind="error" title="Tracks unavailable" message="Could not load track records from Supabase." />;
  }
  return (
    <div className="space-y-5">
      <PageHeader title="Tracks" subtitle="Track records from Supabase. Bundle prices remain unset until configured." />
      {tracks?.length ? (
        <DataTable
          rows={tracks}
          rowKey={({ id }) => id}
          columns={[
            { key: 'title', header: 'Track' },
            { key: 'slug', header: 'Slug' },
            { key: 'status', header: 'Status', render: ({ status }) => status.replace('_', ' ') },
            { key: 'price_egp', header: 'Bundle price', render: ({ price_egp }) => price_egp === null ? 'Not set' : `${price_egp} EGP` },
          ]}
        />
      ) : (
        <OperationalState kind="empty" title="No tracks yet" description="Track records will appear here when they are added in Supabase." />
      )}
    </div>
  );
}
