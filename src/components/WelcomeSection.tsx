'use client';

export default function WelcomeSection() {
  const hours = new Date().getHours();
  let greeting = 'Good evening';
  if (hours < 12) greeting = 'Good morning';
  else if (hours < 18) greeting = 'Good afternoon';

  const quickAccess = [
    { name: 'Liked Songs', type: 'Playlist', gradient: 'from-purple-500 to-pink-500' },
    { name: 'Daily Mix 1', type: 'Mix', gradient: 'from-blue-500 to-cyan-500' },
    { name: 'Discover Weekly', type: 'Playlist', gradient: 'from-green-500 to-teal-500' },
    { name: 'Release Radar', type: 'Playlist', gradient: 'from-orange-500 to-red-500' },
    { name: 'Chill Hits', type: 'Playlist', gradient: 'from-indigo-500 to-purple-500' },
    { name: 'Focus Flow', type: 'Playlist', gradient: 'from-teal-500 to-green-500' },
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-3xl md:text-4xl font-bold text-white">
        {greeting}
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {quickAccess.map((item) => (
          <button
            key={item.name}
            className="glass rounded-xl p-4 hover:bg-[var(--midnight-blue-light)] transition-all group"
          >
            <div className="aspect-square rounded-lg bg-gradient-to-br from-[var(--electric-purple)] to-[var(--electric-purple-dark)] mb-3 flex items-center justify-center overflow-hidden relative">
              <div className="text-white font-bold text-2xl">
                {item.name.split(' ').map(word => word[0]).join('')}
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[var(--electric-purple)] flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white ml-1">
                    <path d="M8 5v14l11-7z"></path>
                  </svg>
                </div>
              </div>
            </div>
            <p className="text-white font-medium truncate">{item.name}</p>
            <p className="text-sm text-gray-400 truncate">{item.type}</p>
          </button>
        ))}
      </div>
    </div>
  );
}