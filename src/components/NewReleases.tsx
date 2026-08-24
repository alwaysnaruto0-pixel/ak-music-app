'use client';

export default function NewReleases() {
  const newReleases = [
    { name: 'Midnight Echoes', artist: 'Luna Nova', genre: 'Electronic', gradient: 'from-purple-600 to-pink-600' },
    { name: 'Summer Vibes', artist: 'Beach Collective', genre: 'Pop', gradient: 'from-yellow-500 to-orange-500' },
    { name: 'Dark Nights', artist: 'Shadow Beats', genre: 'Hip-Hop', gradient: 'from-gray-700 to-gray-900' },
    { name: 'Ocean Dreams', artist: 'Wave Riders', genre: 'Chill', gradient: 'from-blue-500 to-cyan-500' },
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">New Releases</h2>
        <button className="text-sm text-gray-400 hover:text-white transition-colors">See all</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {newReleases.map((release) => (
          <button
            key={release.name}
            className="glass rounded-xl p-4 hover:bg-[var(--midnight-blue-light)] transition-all group text-left"
          >
            <div className={`aspect-square rounded-lg bg-gradient-to-br ${release.gradient} mb-3 flex items-center justify-center overflow-hidden relative`}>
              <div className="text-white font-bold text-3xl">
                {release.name.split(' ').map(word => word[0]).join('')}
              </div>
              <div className="absolute top-2 right-2 px-2 py-1 bg-[var(--electric-purple)] rounded-full text-xs text-white font-medium">
                NEW
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[var(--electric-purple)] flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white ml-1">
                    <path d="M8 5v14l11-7z"></path>
                  </svg>
                </div>
              </div>
            </div>
            <p className="text-white font-medium truncate">{release.name}</p>
            <p className="text-sm text-gray-400 truncate">{release.artist} • {release.genre}</p>
          </button>
        ))}
      </div>
    </section>
  );
}