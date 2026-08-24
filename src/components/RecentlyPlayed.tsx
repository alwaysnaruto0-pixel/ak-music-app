'use client';

export default function RecentlyPlayed() {
  const recentAlbums = [
    { name: 'Midnight Dreams', artist: 'Luna Nova', gradient: 'from-violet-600 to-indigo-600' },
    { name: 'Electric Nights', artist: 'Synthwave Collective', gradient: 'from-fuchsia-600 to-pink-600' },
    { name: 'Ocean Waves', artist: 'Ambient Sounds', gradient: 'from-blue-600 to-cyan-600' },
    { name: 'Urban Jungle', artist: 'Bass Theory', gradient: 'from-emerald-600 to-teal-600' },
    { name: 'Neon Lights', artist: 'Retro Future', gradient: 'from-purple-600 to-violet-600' },
    { name: 'Desert Sunset', artist: 'Chill Masters', gradient: 'from-orange-600 to-red-600' },
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Recently Played</h2>
        <button className="text-sm text-gray-400 hover:text-white transition-colors">See all</button>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {recentAlbums.map((album) => (
          <button
            key={album.name}
            className="flex-shrink-0 w-36 md:w-44 glass rounded-xl p-3 hover:bg-[var(--midnight-blue-light)] transition-all group text-left"
          >
            <div className={`aspect-square rounded-lg bg-gradient-to-br ${album.gradient} mb-3 flex items-center justify-center overflow-hidden relative`}>
              <div className="text-white font-bold text-xl">
                {album.name.split(' ').map(word => word[0]).join('')}
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-[var(--electric-purple)] flex items-center justify-center">
                  <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            </div>
            <p className="text-white font-medium truncate text-sm">{album.name}</p>
            <p className="text-xs text-gray-400 truncate">{album.artist}</p>
          </button>
        ))}
      </div>
    </section>
  );
}