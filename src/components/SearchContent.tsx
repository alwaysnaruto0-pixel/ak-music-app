'use client';

import SearchBar from '@/components/SearchBar';
import CategoryCards from '@/components/CategoryCards';
import SearchBanner from '@/components/SearchBanner';
import SearchRecommendations from '@/components/SearchRecommendations';
import { useSong } from '@/components/Layout';

export default function SearchContent() {
  const { setCurrentSong } = useSong();

  return (
    <div className="p-6 md:p-8 space-y-8">
      <SearchBanner />
      <SearchBar onVideoSelect={setCurrentSong} />
      <SearchRecommendations />
      <CategoryCards />
    </div>
  );
}