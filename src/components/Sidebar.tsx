'use client';

export default function Sidebar() {
  const menuItems = [
    { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>, label: 'Home', active: true },
    { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>, label: 'Search', active: false },
    { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>, label: 'Your Library', active: false },
  ];

  const libraryItems = [
    { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>, label: 'Liked Songs', active: false },
    { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>, label: 'Create Playlist', active: false },
  ];

  return (
    <aside className="w-64 bg-[var(--midnight-blue)] p-6 flex flex-col glass border-r border-[var(--glass-border)]">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-[var(--electric-purple)] to-[var(--electric-purple-light)] bg-clip-text text-transparent">
          AK
        </h1>
      </div>

      {/* Main Navigation */}
      <nav className="mb-8">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.label}>
              <button
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                  item.active
                    ? 'bg-[var(--electric-purple)] text-white shadow-lg shadow-[var(--electric-purple)]/30'
                    : 'text-gray-400 hover:bg-[var(--midnight-blue-light)] hover:text-white'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Library Section */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-gray-400 font-semibold text-sm uppercase tracking-wider">Your Library</h2>
          <button className="text-gray-400 hover:text-[var(--electric-purple)] transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </button>
        </div>
        <ul className="space-y-2">
          {libraryItems.map((item) => (
            <li key={item.label}>
              <button
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                  item.active
                    ? 'bg-[var(--electric-purple)] text-white'
                    : 'text-gray-400 hover:bg-[var(--midnight-blue-light)] hover:text-white'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Playlists */}
      <div className="mt-6">
        <h3 className="text-gray-400 font-semibold text-sm uppercase tracking-wider mb-4">Playlists</h3>
        <ul className="space-y-2">
          {['Chill Vibes', 'Workout Mix', 'Focus Mode', 'Party Hits'].map((playlist) => (
            <li key={playlist}>
              <button className="w-full text-left px-4 py-2 text-gray-400 hover:text-white hover:bg-[var(--midnight-blue-light)] rounded-lg transition-all">
                {playlist}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}