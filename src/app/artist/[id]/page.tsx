import Layout from '@/components/Layout';
import ArtistProfile from '@/components/ArtistProfile';

export default function ArtistPage({ params }: { params: { id: string } }) {
  return (
    <Layout>
      <ArtistProfile artistId={params.id} />
    </Layout>
  );
}