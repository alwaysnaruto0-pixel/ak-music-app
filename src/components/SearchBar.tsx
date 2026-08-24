'use client';

import { useState, useEffect } from 'react';
import { searchYouTube, getVideoId } from '@/lib/youtube-api';

export default function SearchBar({ onVideoSelect }: { onVideoSelect?: (video: any) => void }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const searchTimeout = setTimeout(async () => {
      if (query.length > 2) {
        setIsLoading(true);
        const videos = await searchYouTube(query + ' music', 8);
        setResults(videos);
        setIsLoading(false);
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(searchTimeout);
  }, [query]);

  const handleVideoClick = (video: any) => {
    if (onVideoSelect) {
      const videoId = getVideoId(video);
      onVideoSelect({
        title: video.snippet.title,
        artist: video.snippet.channelTitle,
        videoId: videoId,
        thumbnail: video.snippet.thumbnails.medium.url,
        duration: '0:00',
        videoObject: video // Keep the full video object for related videos
      });
    }
    setQuery('');
    setResults([]);
  };

  return (
    <div className="relative z-20">
      <div className="relative">
        <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          placeholder="What do you want to listen to?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-[var(--midnight-blue-light)] text-white placeholder-gray-400 rounded-full py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[var(--electric-purple)] transition-all"
        />
      </div>

      {/* Search Results Dropdown */}
      {query.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 glass rounded-xl overflow-hidden shadow-2xl max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-center text-gray-400">Searching YouTube...</div>
          ) : results.length > 0 ? (
            results.map((video, index) => (
              <button
                key={video.id?.videoId || video.id || `video-${index}`}
                onClick={() => handleVideoClick(video)}
                className="w-full flex items-center gap-4 p-4 hover:bg-[var(--midnight-blue-light)] transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={video.snippet.thumbnails.default.url} alt={video.snippet.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium truncate">{video.snippet.title}</p>
                  <p className="text-sm text-gray-400 truncate">{video.snippet.channelTitle}</p>
                </div>
              </button>
            ))
          ) : (
            <div className="p-4 text-center text-gray-400">No results found</div>
          )}
        </div>
      )}
    </div>
  );
}