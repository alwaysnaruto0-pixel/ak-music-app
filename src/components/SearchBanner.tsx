'use client';

export default function SearchBanner() {
  return (
    <div className="relative h-64 md:h-80 rounded-2xl bg-gradient-to-r from-[var(--electric-purple)] via-[var(--electric-purple-dark)] to-[var(--midnight-blue)] overflow-hidden mb-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-[var(--electric-purple-light)]/30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Discover Your Sound
        </h2>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl">
          Explore millions of songs, playlists, and artists tailored just for you
        </p>
        <div className="mt-6 flex gap-4">
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <div className="w-2 h-2 rounded-full bg-[var(--electric-purple-light)]" />
            <span>New Releases</span>
          </div>
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <div className="w-2 h-2 rounded-full bg-[var(--electric-purple-light)]" />
            <span>Trending</span>
          </div>
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <div className="w-2 h-2 rounded-full bg-[var(--electric-purple-light)]" />
            <span>For You</span>
          </div>
        </div>
      </div>
    </div>
  );
}