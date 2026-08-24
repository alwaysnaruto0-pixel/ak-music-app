'use client';

import { useState } from 'react';

export default function ArtistProfile({ artistId }: { artistId: string }) {
  const [isFollowing, setIsFollowing] = useState(false);

  const artist = {
    name: 'Luna Nova',
    followers: '2.5M',
    monthlyListeners: '15.2M',
    verified: true,
    gradient: 'from-purple-600 via-pink-500 to-orange-400'
  };

  const popularSongs = [
    { name: 'Starlight', plays: '45.2M', duration: '3:45', album: 'Midnight Dreams' },
    { name: 'Neon Dreams', plays: '38.7M', duration: '4:12', album: 'Electric Nights' },
    { name: 'Ocean Breeze', plays: '32.1M', duration: '5:30', album: 'Midnight Dreams' },
    { name: 'City Lights', plays: '28.5M', duration: '3:58', album: 'Urban Jungle' },
    { name: 'Midnight Run', plays: '24.3M', duration: '4:25', album: 'Electric Nights' },
  ];

  const albums = [
    { name: 'Midnight Dreams', year: 2024, songs: 12, gradient: 'from-violet-600 to-indigo-600' },
    { name: 'Electric Nights', year: 2023, songs: 10, gradient: 'from-fuchsia-600 to-pink-600' },
    { name: 'Ocean Waves', year: 2022, songs: 8, gradient: 'from-blue-600 to-cyan-600' },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className={`relative h-80 md:h-96 rounded-2xl bg-gradient-to-br ${artist.gradient} overflow-hidden`}>
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex items-center gap-2 mb-2">
            {artist.verified && (
              <div className="w-5 h-5 rounded-full bg-[var(--electric-purple)] flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                </svg>
              </div>
            )}
            <span className="text-white/80 text-sm">Verified Artist</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">{artist.name}</h1>
          <div className="flex items-center gap-4 text-white/80 text-sm">
            <span>{artist.followers} followers</span>
            <span>{artist.monthlyListeners} monthly listeners</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <button className="w-14 h-14 rounded-full bg-[var(--electric-purple)] hover:bg-[var(--electric-purple-light)] text-white flex items-center justify-center transition-all shadow-lg shadow-[var(--electric-purple)]/30">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-1">
            <path d="M8 5v14l11-7z"></path>
          </svg>
        </button>
        <button
          onClick={() => setIsFollowing(!isFollowing)}
          className={`px-8 py-3 rounded-full font-semibold transition-all ${
            isFollowing
              ? 'bg-[var(--midnight-blue-light)] text-white border border-[var(--glass-border)]'
              : 'bg-white text-black hover:scale-105'
          }`}
        >
          {isFollowing ? 'Following' : 'Follow'}
        </button>
        <button className="w-12 h-12 rounded-full border border-[var(--glass-border)] text-gray-400 hover:text-white hover:border-white transition-all flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l5 5M4 4l5 5"></path>
          </svg>
        </button>
        <button className="w-12 h-12 rounded-full border border-[var(--glass-border)] text-gray-400 hover:text-[var(--electric-purple)] hover:border-[var(--electric-purple)] transition-all flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <button className="w-12 h-12 rounded-full border border-[var(--glass-border)] text-gray-400 hover:text-white hover:border-white transition-all flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="1"></circle>
            <circle cx="19" cy="12" r="1"></circle>
            <circle cx="5" cy="12" r="1"></circle>
          </svg>
        </button>
      </div>

      {/* Popular Songs */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Popular</h2>
        <div className="glass rounded-xl overflow-hidden">
          {popularSongs.map((song, index) => (
            <div
              key={song.name}
              className="flex items-center gap-4 p-4 hover:bg-[var(--midnight-blue-light)] transition-colors group"
            >
              <span className="text-gray-400 w-6 text-center group-hover:hidden">{index + 1}</span>
              <button className="w-6 h-6 hidden group-hover:flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                  <path d="M8 5v14l11-7z"></path>
                </svg>
              </button>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate">{song.name}</p>
                <p className="text-sm text-gray-400 truncate">{song.album}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-gray-400 text-sm">{song.plays}</span>
                <span className="text-gray-400 text-sm">{song.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Albums */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Discography</h2>
          <button className="text-sm text-gray-400 hover:text-white transition-colors">Show all</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {albums.map((album) => (
            <button
              key={album.name}
              className="glass rounded-xl p-4 hover:bg-[var(--midnight-blue-light)] transition-all group text-left"
            >
              <div className={`aspect-square rounded-lg bg-gradient-to-br ${album.gradient} mb-3 flex items-center justify-center overflow-hidden relative`}>
                <div className="text-white font-bold text-3xl">
                  {album.name.split(' ').map(word => word[0]).join('')}
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[var(--electric-purple)] flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white ml-1">
                      <path d="M8 5v14l11-7z"></path>
                    </svg>
                  </div>
                </div>
              </div>
              <p className="text-white font-medium truncate">{album.name}</p>
              <p className="text-sm text-gray-400">{album.year} • {album.songs} songs</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}