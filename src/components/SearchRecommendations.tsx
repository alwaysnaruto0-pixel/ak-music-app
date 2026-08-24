'use client';

import { useState, useEffect } from 'react';
import { searchYouTube } from '@/lib/youtube-api';
import { useSong } from '@/components/Layout';

export default function SearchRecommendations() {
  const [recentSearches, setRecentSearches] = useState([
    'badtameez dil',
    'lo-fi beats',
    'workout music',
    'chill vibes',
    'party hits',
  ]);
  const [trendingResults, setTrendingResults] = useState<any[]>([]);
  const [isLoadingTrending, setIsLoadingTrending] = useState(false);
  const { setCurrentSong } = useSong();

  useEffect(() => {
    async function fetchTrending() {
      setIsLoadingTrending(true);
      try {
        const trending = await searchYouTube('trending music 2024', 5);
        setTrendingResults(trending);
      } catch (error) {
        console.error('Error fetching trending:', error);
      } finally {
        setIsLoadingTrending(false);
      }
    }
    fetchTrending();
  }, []);

  const handleRecentSearch = (search: string) => {
    // This would trigger the search functionality
    console.log('Searching for:', search);
  };

  const handleTrendingClick = (video: any) => {
    const videoId = typeof video.id === 'string' ? video.id : video.id?.videoId;
    setCurrentSong({
      title: video.snippet.title,
      artist: video.snippet.channelTitle,
      videoId: videoId,
      thumbnail: video.snippet.thumbnails.medium.url,
      duration: '0:00',
      videoObject: video
    });
  };

  const quickPicks = [
    'Pop Hits 2024',
    'Bollywood Classics',
    'Punjabi Charts',
    'Indie Discoveries',
    'Electronic Dance',
    'R&B Soul',
  ];

  return (
    <div className="space-y-8">
      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Recent Searches</h2>
            <button 
              onClick={() => setRecentSearches([])}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            {recentSearches.map((search) => (
              <button
                key={search}
                onClick={() => handleRecentSearch(search)}
                className="px-4 py-2 rounded-full bg-[var(--midnight-blue-light)] text-gray-300 hover:bg-[var(--electric-purple)] hover:text-white transition-all flex items-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                {search}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Trending Searches */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Trending Searches</h2>
        {isLoadingTrending ? (
          <div className="glass rounded-xl p-4 text-center text-gray-400">Loading trending searches...</div>
        ) : trendingResults.length > 0 ? (
          <div className="glass rounded-xl overflow-hidden">
            {trendingResults.map((video, index) => (
              <button
                key={index}
                onClick={() => handleTrendingClick(video)}
                className="w-full flex items-center gap-4 p-4 hover:bg-[var(--midnight-blue-light)] transition-colors text-left"
              >
                <span className="text-2xl font-bold text-[var(--electric-purple)] w-8">{index + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium truncate">{video.snippet.title}</p>
                  <p className="text-sm text-gray-400 truncate">{video.snippet.channelTitle}</p>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                    <polyline points="17 6 23 6 23 12"></polyline>
                  </svg>
                  <span className="text-sm text-gray-400">Trending</span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="glass rounded-xl p-4 text-center text-gray-400">No trending searches available</div>
        )}
      </section>

      {/* Quick Picks */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Quick Picks</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {quickPicks.map((pick) => (
            <button
              key={pick}
              onClick={() => handleRecentSearch(pick)}
              className="glass rounded-xl p-4 hover:bg-[var(--midnight-blue-light)] transition-all text-left"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--electric-purple)] to-[var(--electric-purple-dark)] mb-3 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"></path>
                </svg>
              </div>
              <p className="text-white font-medium">{pick}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}