import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import Tracks from '@/components/sections/Tracks';
import { getPublicTracks } from '@/lib/catalog/service';

export default async function TracksPage() {
  let tracks = null;
  try {
    tracks = await getPublicTracks();
  } catch {
    // The section renders an explicit unavailable state rather than fixture data.
  }
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fbfbf9] pb-16 pt-24">
        <Tracks tracks={tracks} />
      </main>
      <Footer />
    </>
  );
}
