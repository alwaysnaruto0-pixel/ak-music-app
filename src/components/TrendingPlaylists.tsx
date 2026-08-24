'use client';

export default function TrendingPlaylists() {
  const trending = [
    { name: 'Summer Hits 2024', plays: '2.5M plays', gradient: 'from-yellow-400 to-orange-500' },
    { name: 'Indie Discovery', plays: '1.8M plays', gradient: 'from-indigo-500 to-purple-500' },
    { name: 'R&B Soul', plays: '3.2M plays', gradient: 'from-pink-500 to-rose-500' },
    { name: 'Electronic Beats', plays: '2.1M plays', gradient: 'from-cyan-500 to-blue-500' },
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Trending Now</h2>
        <button className="text-sm text-gray-400 hover:text-white transition-colors">See all</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {trending.map((playlist) => (
          <button
            key={playlist.name}
            className="glass rounded-xl p-4 hover:bg-[var(--midnight-blue-light)] transition-all group text-left"
          >
            <div className={`aspect-square rounded-lg bg-gradient-to-br ${playlist.gradient} mb-3 flex items-center justify-center overflow-hidden relative`}>
              <div className="text-white font-bold text-3xl">
                {playlist.name.split(' ').map(word => word[0]).join('')}
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[var(--electric-purple)] flex items-center justify-center">
                  <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            </div>
            <p className="text-white font-medium truncate">{playlist.name}</p>
            <p className="text-sm text-gray-400 truncate">{playlist.plays}</p>
          </button>
        ))}
      </div>
    </section>
  );
}