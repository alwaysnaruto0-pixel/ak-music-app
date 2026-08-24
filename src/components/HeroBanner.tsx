'use client';

export default function HeroBanner() {
  const hours = new Date().getHours();
  let greeting = 'Good Evening';
  if (hours < 12) greeting = 'Good Morning';
  else if (hours < 18) greeting = 'Good Afternoon';

  return (
    <div className="relative h-80 md:h-96 rounded-2xl bg-gradient-to-r from-[var(--electric-purple)] via-[var(--electric-purple-dark)] to-[var(--midnight-blue)] overflow-hidden mb-8 glow-purple">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-[var(--naruto-orange)]/30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
      </div>

      {/* Animated accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 accent-line" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center items-start px-6 md:px-12">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          {greeting}
        </h1>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-6">
          Your personalized music experience awaits. Discover new tracks and revisit your favorites.
        </p>
        <div className="flex gap-4">
          <button className="px-6 py-3 rounded-full bg-gradient-to-r from-[var(--naruto-orange)] to-[var(--naruto-orange-light)] text-white font-semibold hover:scale-105 transition-transform shadow-lg">
            Start Listening
          </button>
          <button className="px-6 py-3 rounded-full border-2 border-white text-white font-semibold hover:bg-white/10 transition-all">
            Explore
          </button>
        </div>
      </div>
    </div>
  );
}