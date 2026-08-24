'use client';

import { useState } from 'react';

export default function LibraryContent() {
  const [activeTab, setActiveTab] = useState('playlists');

  const tabs = [
    { id: 'playlists', label: 'Playlists', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg> },
    { id: 'albums', label: 'Albums', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg> },
    { id: 'liked', label: 'Liked Songs', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg> },
  ];

  const playlists = [
    { name: 'Chill Vibes', songs: 45, gradient: 'from-purple-500 to-pink-500' },
    { name: 'Workout Mix', songs: 32, gradient: 'from-blue-500 to-cyan-500' },
    { name: 'Focus Mode', songs: 28, gradient: 'from-green-500 to-teal-500' },
    { name: 'Party Hits', songs: 67, gradient: 'from-orange-500 to-red-500' },
    { name: 'Road Trip', songs: 54, gradient: 'from-yellow-500 to-orange-500' },
  ];

  const albums = [
    { name: 'Midnight Dreams', artist: 'Luna Nova', year: 2024, gradient: 'from-violet-600 to-indigo-600' },
    { name: 'Electric Nights', artist: 'Synthwave Collective', year: 2023, gradient: 'from-fuchsia-600 to-pink-600' },
    { name: 'Ocean Waves', artist: 'Ambient Sounds', year: 2024, gradient: 'from-blue-600 to-cyan-600' },
    { name: 'Urban Jungle', artist: 'Bass Theory', year: 2023, gradient: 'from-emerald-600 to-teal-600' },
  ];

  const likedSongs = [
    { name: 'Starlight', artist: 'Luna Nova', duration: '3:45' },
    { name: 'Neon Dreams', artist: 'Synthwave Collective', duration: '4:12' },
    { name: 'Ocean Breeze', artist: 'Ambient Sounds', duration: '5:30' },
    { name: 'City Lights', artist: 'Bass Theory', duration: '3:58' },
    { name: 'Midnight Run', artist: 'Retro Future', duration: '4:25' },
  ];

  return (
    <div className="p-6 md:p-8 space-y-6">
      <h1 className="text-3xl font-bold text-white">Your Library</h1>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[var(--glass-border)] pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
              activeTab === tab.id
                ? 'bg-[var(--electric-purple)] text-white'
                : 'text-gray-400 hover:text-white hover:bg-[var(--midnight-blue-light)]'
            }`}
          >
            {tab.icon}
            <span className="font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'playlists' && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {playlists.map((playlist) => (
            <button
              key={playlist.name}
              className="glass rounded-xl p-4 hover:bg-[var(--midnight-blue-light)] transition-all group text-left"
            >
              <div className={`aspect-square rounded-lg bg-gradient-to-br ${playlist.gradient} mb-3 flex items-center justify-center overflow-hidden`}>
                <div className="text-white font-bold text-3xl">
                  {playlist.name.split(' ').map(word => word[0]).join('')}
                </div>
              </div>
              <p className="text-white font-medium truncate">{playlist.name}</p>
              <p className="text-sm text-gray-400">{playlist.songs} songs</p>
            </button>
          ))}
        </div>
      )}

      {activeTab === 'albums' && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {albums.map((album) => (
            <button
              key={album.name}
              className="glass rounded-xl p-4 hover:bg-[var(--midnight-blue-light)] transition-all group text-left"
            >
              <div className={`aspect-square rounded-lg bg-gradient-to-br ${album.gradient} mb-3 flex items-center justify-center overflow-hidden`}>
                <div className="text-white font-bold text-3xl">
                  {album.name.split(' ').map(word => word[0]).join('')}
                </div>
              </div>
              <p className="text-white font-medium truncate">{album.name}</p>
              <p className="text-sm text-gray-400">{album.artist} • {album.year}</p>
            </button>
          ))}
        </div>
      )}

      {activeTab === 'liked' && (
        <div className="glass rounded-xl overflow-hidden">
          <div className="flex items-center gap-4 p-4 border-b border-[var(--glass-border)]">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--electric-purple)] to-[var(--electric-purple-dark)] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </div>
            <div>
              <h3 className="text-white font-semibold">Liked Songs</h3>
              <p className="text-sm text-gray-400">{likedSongs.length} songs</p>
            </div>
          </div>
          <div className="divide-y divide-[var(--glass-border)]">
            {likedSongs.map((song, index) => (
              <div
                key={song.name}
                className="flex items-center gap-4 p-4 hover:bg-[var(--midnight-blue-light)] transition-colors group"
              >
                <span className="text-gray-400 w-6 text-center">{index + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium truncate">{song.name}</p>
                  <p className="text-sm text-gray-400 truncate">{song.artist}</p>
                </div>
                <div className="flex items-center gap-4">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  <span className="text-gray-400 text-sm">{song.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}