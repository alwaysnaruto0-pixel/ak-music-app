'use client';

import { useState, createContext, useContext } from 'react';
import MusicPlayer from './MusicPlayer';
import MobileNav from './MobileNav';

interface SongContextType {
  currentSong: any;
  setCurrentSong: (song: any) => void;
  playlist: any[];
  setPlaylist: (songs: any[]) => void;
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

const SongContext = createContext<SongContextType | undefined>(undefined);

export function useSong() {
  const context = useContext(SongContext);
  if (!context) {
    throw new Error('useSong must be used within a SongProvider');
  }
  return context;
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [currentSong, setCurrentSong] = useState({
    title: "Midnight Dreams",
    artist: "Luna Nova",
    album: "Electric Nights",
    duration: "3:45",
    cover: "/api/placeholder/400/400",
    videoId: "",
    thumbnail: ""
  });
  const [playlist, setPlaylist] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleNextSong = () => {
    if (playlist.length > 0 && currentIndex < playlist.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setCurrentSong(playlist[nextIndex]);
    }
  };

  const handlePreviousSong = () => {
    if (playlist.length > 0 && currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      setCurrentSong(playlist[prevIndex]);
    }
  };

  return (
    <SongContext.Provider value={{ 
      currentSong, 
      setCurrentSong, 
      playlist, 
      setPlaylist,
      currentIndex,
      setCurrentIndex,
      isPlaying,
      setIsPlaying
    }}>
      <div className="min-h-screen bg-[var(--midnight-blue)] flex flex-col">
        {/* Main Content */}
        <main className="flex-1 overflow-y-auto pb-24 md:pb-24">
          {/* Header */}
          <header className="sticky top-0 z-30 glass border-b border-[var(--glass-border)] px-6 py-4">
            <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--naruto-orange)] to-[var(--naruto-orange-light)] flex items-center justify-center glow-orange">
                  <span className="text-white font-bold text-lg">AK</span>
                </div>
                <h1 className="text-2xl font-bold naruto-gradient">
                  Music
                </h1>
              </div>
              <nav className="hidden md:flex items-center gap-6">
                <a href="/" className="text-white font-medium hover:text-[var(--naruto-orange-light)] transition-colors flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 12 2"></polyline>
                  </svg>
                  Home
                </a>
                <a href="/search" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                  Search
                </a>
                <a href="/library" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                  </svg>
                  Library
                </a>
              </nav>
            </div>
          </header>

          {/* Page Content */}
          <div className="max-w-screen-2xl mx-auto">
            {children}
          </div>
        </main>

        {/* Music Player */}
        <MusicPlayer 
          song={currentSong} 
          onNext={handleNextSong}
          onPrevious={handlePreviousSong}
        />

        {/* Mobile Navigation */}
        <MobileNav />
      </div>
    </SongContext.Provider>
  );
}