'use client';

import { useRouter } from 'next/navigation';
import { searchYouTube } from '@/lib/youtube-api';
import { useSong } from '@/components/Layout';

export default function CategoryCards() {
  const router = useRouter();
  const { setCurrentSong } = useSong();

  const categories = [
    { name: 'Pop', color: 'from-pink-500 to-rose-500', search: 'pop music' },
    { name: 'Hip-Hop', color: 'from-purple-500 to-indigo-500', search: 'hip hop music' },
    { name: 'Rock', color: 'from-red-500 to-orange-500', search: 'rock music' },
    { name: 'Electronic', color: 'from-cyan-500 to-blue-500', search: 'electronic music' },
    { name: 'R&B', color: 'from-violet-500 to-purple-500', search: 'r&b music' },
    { name: 'Jazz', color: 'from-amber-500 to-yellow-500', search: 'jazz music' },
    { name: 'Classical', color: 'from-slate-500 to-gray-500', search: 'classical music' },
    { name: 'Country', color: 'from-green-500 to-emerald-500', search: 'country music' },
    { name: 'Latin', color: 'from-orange-500 to-red-500', search: 'latin music' },
    { name: 'Indie', color: 'from-teal-500 to-cyan-500', search: 'indie music' },
    { name: 'Metal', color: 'from-gray-700 to-gray-900', search: 'metal music' },
    { name: 'Blues', color: 'from-blue-600 to-indigo-600', search: 'blues music' },
    { name: 'Hindi Songs', color: 'from-orange-600 to-red-600', search: 'hindi songs bollywood' },
    { name: 'Punjabi', color: 'from-yellow-500 to-orange-600', search: 'punjabi music' },
    { name: 'Bollywood', color: 'from-pink-600 to-purple-600', search: 'bollywood songs' },
    { name: 'Lo-Fi', color: 'from-blue-400 to-purple-400', search: 'lofi beats chill' },
  ];

  const handleCategoryClick = async (category: any) => {
    try {
      const videos = await searchYouTube(category.search, 12);
      const playlist = videos.map((video, index) => {
        const videoId = typeof video.id === 'string' ? video.id : video.id?.videoId;
        return {
          id: videoId || `video-${index}`,
          title: video.snippet.title,
          artist: video.snippet.channelTitle,
          videoId: videoId,
          thumbnail: video.snippet.thumbnails.medium.url,
          duration: '0:00',
          videoObject: video
        };
      });
      
      // Set playlist and play first song
      if (playlist.length > 0) {
        const { setPlaylist, setCurrentSong, setCurrentIndex, setIsPlaying } = useSong();
        setPlaylist(playlist);
        setCurrentIndex(0);
        setCurrentSong(playlist[0]);
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('Error loading category:', error);
    }
  };

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-white">Browse All</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => handleCategoryClick(category)}
            className={`relative h-32 rounded-xl bg-gradient-to-br ${category.color} hover:scale-105 transition-transform overflow-hidden`}
          >
            <span className="absolute bottom-4 left-4 text-white font-bold text-xl">{category.name}</span>
            <div className="absolute top-2 right-2 w-16 h-16 bg-white/20 rounded-full blur-xl" />
          </button>
        ))}
      </div>
    </section>
  );
}