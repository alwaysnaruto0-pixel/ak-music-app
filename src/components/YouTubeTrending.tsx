'use client';

import { useState, useEffect } from 'react';
import { getTrendingVideos, formatYouTubeDuration, getVideoId } from '@/lib/youtube-api';
import { useSong } from '@/components/Layout';

export default function YouTubeTrending() {
  const [videos, setVideos] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { setCurrentSong, setPlaylist, setCurrentIndex, setIsPlaying } = useSong();

  useEffect(() => {
    async function fetchTrending() {
      try {
        const trendingVideos = await getTrendingVideos('US', 8);
        setVideos(trendingVideos);
      } catch (error) {
        console.error('Error fetching trending videos:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchTrending();
  }, []);

  const handleVideoClick = (video: any) => {
    const videoId = getVideoId(video);
    const song = {
      title: video.snippet.title,
      artist: video.snippet.channelTitle,
      videoId: videoId,
      thumbnail: video.snippet.thumbnails.medium.url,
      duration: video.contentDetails ? formatYouTubeDuration(video.contentDetails.duration) : '0:00',
      videoObject: video
    };
    
    // Set as current song and create playlist from trending
    setCurrentSong(song);
    const playlist = videos.map((v, index) => {
      const vid = getVideoId(v);
      return {
        id: vid || `video-${index}`,
        title: v.snippet.title,
        artist: v.snippet.channelTitle,
        videoId: vid,
        thumbnail: v.snippet.thumbnails.medium.url,
        duration: v.contentDetails ? formatYouTubeDuration(v.contentDetails.duration) : '0:00',
        videoObject: v
      };
    });
    setPlaylist(playlist);
    setCurrentIndex(videos.indexOf(video));
    setIsPlaying(true);
  };

  if (isLoading) {
    return (
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Trending on YouTube</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="glass rounded-xl p-4 animate-pulse">
              <div className="aspect-square rounded-lg bg-[var(--midnight-blue-light)] mb-3" />
              <div className="h-4 bg-[var(--midnight-blue-light)] rounded mb-2" />
              <div className="h-3 bg-[var(--midnight-blue-light)] rounded" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Trending on YouTube</h2>
        <button className="text-sm text-gray-400 hover:text-white transition-colors">See all</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {videos.map((video, index) => (
          <button
            key={video.id?.videoId || video.id || `trending-${index}`}
            onClick={() => handleVideoClick(video)}
            className="glass rounded-xl p-4 hover:bg-[var(--midnight-blue-light)] transition-all group text-left"
          >
            <div className="aspect-square rounded-lg overflow-hidden mb-3 relative">
              <img 
                src={video.snippet.thumbnails.medium.url} 
                alt={video.snippet.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[var(--electric-purple)] flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white ml-1">
                    <path d="M8 5v14l11-7z"></path>
                  </svg>
                </div>
              </div>
            </div>
            <p className="text-white font-medium truncate line-clamp-2">{video.snippet.title}</p>
            <p className="text-sm text-gray-400 truncate">{video.snippet.channelTitle}</p>
          </button>
        ))}
      </div>
    </section>
  );
}