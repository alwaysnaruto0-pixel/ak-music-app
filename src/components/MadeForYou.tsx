'use client';

export default function MadeForYou() {
  const playlists = [
    { name: 'Chill Vibes', description: 'Relax and unwind', gradient: 'from-purple-500 to-pink-500' },
    { name: 'Workout Energy', description: 'High intensity beats', gradient: 'from-blue-500 to-cyan-500' },
    { name: 'Focus Mode', description: 'Concentration music', gradient: 'from-green-500 to-teal-500' },
    { name: 'Party Hits', description: 'Dance the night away', gradient: 'from-orange-500 to-red-500' },
  ];

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Made For You</h2>
        <button className="text-sm text-gray-400 hover:text-white transition-colors">See all</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
            <p className="text-sm text-gray-400 truncate">{playlist.description}</p>
          </button>
        ))}
      </div>
    </section>
  );
}