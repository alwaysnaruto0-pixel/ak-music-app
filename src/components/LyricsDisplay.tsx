'use client';

import { useState } from 'react';
import { useSong } from '@/components/Layout';

export default function LyricsDisplay() {
  const [showLyrics, setShowLyrics] = useState(false);
  const { currentSong } = useSong();

  // Mock lyrics for demonstration
  const mockLyrics: { [key: string]: string[] } = {
    'badtameez dil': [
      "बदतमीज़ दिल, बदतमीज़ दिल",
      "बदतमीज़ दिल माने ना, माने ना",
      "ये जो हाल है, सवाल है",
      "दिल बदतमीज़ है, बदतमीज़ है",
      "माने ना, माने ना",
      "इश्क लगाओ, इश्क लगाओ",
      "दिल तो इश्क में है",
      "बदतमीज़ दिल..."
    ],
    'default': [
      "🎵 Lyrics will appear here",
      "Search for a song to see its lyrics",
      "This feature will show synchronized lyrics",
      "for the currently playing song",
      "♪ ♫ ♪ ♫ ♪",
      "Support for real lyrics coming soon!",
      "♪ ♫ ♪ ♫ ♪"
    ]
  };

  const getCurrentLyrics = () => {
    const songTitle = currentSong.title.toLowerCase();
    for (const [key, lyrics] of Object.entries(mockLyrics)) {
      if (songTitle.includes(key)) {
        return lyrics;
      }
    }
    return mockLyrics['default'];
  };

  const lyrics = getCurrentLyrics();

  return (
    <div className="fixed top-0 right-0 h-full w-96 bg-[var(--midnight-blue)] glass border-l border-[var(--glass-border)] z-40 overflow-hidden">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Lyrics</h3>
          <button
            onClick={() => setShowLyrics(false)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          <div className="text-center">
            <h4 className="text-lg font-semibold text-white mb-2">{currentSong.title}</h4>
            <p className="text-sm text-gray-400">{currentSong.artist}</p>
          </div>

          <div className="space-y-4 text-center">
            {lyrics.map((line, index) => (
              <p
                key={index}
                className={`text-lg ${
                  index % 3 === 0 
                    ? 'text-[var(--electric-purple)] font-semibold' 
                    : 'text-gray-300'
                }`}
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}