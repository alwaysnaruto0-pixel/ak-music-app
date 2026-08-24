'use client';

import HeroBanner from '@/components/HeroBanner';
import WelcomeSection from '@/components/WelcomeSection';
import TrendingPlaylists from '@/components/TrendingPlaylists';
import RecentlyPlayed from '@/components/RecentlyPlayed';
import MadeForYou from '@/components/MadeForYou';
import NewReleases from '@/components/NewReleases';
import YouTubeTrending from '@/components/YouTubeTrending';
import RelatedSongs from '@/components/RelatedSongs';

export default function HomeContent() {
  return (
    <div className="p-6 md:p-8 space-y-8">
      <HeroBanner />
      <RelatedSongs />
      <YouTubeTrending />
      <WelcomeSection />
      <MadeForYou />
      <NewReleases />
      <TrendingPlaylists />
      <RecentlyPlayed />
    </div>
  );
}