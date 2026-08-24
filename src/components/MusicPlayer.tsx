'use client';

import { useState, useEffect, useRef } from 'react';
import { getYouTubeEmbedUrl } from '@/lib/youtube-api';

export default function MusicPlayer({ song, onNext, onPrevious }: { song: any; onNext?: () => void; onPrevious?: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [progress, setProgress] = useState(35);
  const [volume, setVolume] = useState(70);
  const [playerReady, setPlayerReady] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const playerRef = useRef<any>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load YouTube IFrame API once
  useEffect(() => {
    if (!(window as any).YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }

    (window as any).onYouTubeIframeAPIReady = () => {
      setPlayerReady(true);
    };

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
      }
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, []);

  // Initialize or update player when song changes
  useEffect(() => {
    if (playerReady && song.videoId) {
      if (playerRef.current) {
        playerRef.current.loadVideoById(song.videoId);
        playerRef.current.playVideo();
        setIsPlaying(true);
      } else {
        playerRef.current = new (window as any).YT.Player('youtube-player', {
          height: '0',
          width: '0',
          videoId: song.videoId,
          playerVars: {
            'autoplay': 1,
            'controls': 0,
            'disablekb': 1,
            'fs': 0,
            'modestbranding': 1,
            'rel': 0,
            'playsinline': 1,
            'origin': window.location.origin,
          },
          events: {
            'onReady': (event: any) => {
              setIsPlaying(true);
              setDuration(event.target.getDuration());
              startProgressTracking(event.target);
            },
            'onStateChange': (event: any) => {
              if (event.data === (window as any).YT.PlayerState.PLAYING) {
                setIsPlaying(true);
                setDuration(event.target.getDuration());
                startProgressTracking(event.target);
              } else if (event.data === (window as any).YT.PlayerState.PAUSED) {
                setIsPlaying(false);
                stopProgressTracking();
              } else if (event.data === (window as any).YT.PlayerState.ENDED) {
                setIsPlaying(false);
                stopProgressTracking();
                // Auto-play next song when current song ends
                if (onNext) {
                  onNext();
                }
              }
            },
            'onError': (event: any) => {
              console.error('YouTube player error:', event.data);
              setIsPlaying(false);
            }
          }
        });
      }
    }
  }, [song.videoId, playerReady, onNext]);

  const startProgressTracking = (player: any) => {
    stopProgressTracking();
    progressIntervalRef.current = setInterval(() => {
      if (player && player.getCurrentTime) {
        const currentTime = player.getCurrentTime();
        const duration = player.getDuration();
        setCurrentTime(currentTime);
        setDuration(duration);
        setProgress((currentTime / duration) * 100);
      }
    }, 1000);
  };

  const stopProgressTracking = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  };

  const togglePlay = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.playVideo();
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[var(--midnight-blue)] glass border-t border-[var(--glass-border)] px-4 py-3 z-50">
      {/* Hidden YouTube Player */}
      <div id="youtube-player" className="hidden" />
      
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between gap-4">
        {/* Song Info */}
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--electric-purple)] to-[var(--electric-purple-dark)] flex-shrink-0 overflow-hidden">
            {song.thumbnail ? (
              <img src={song.thumbnail} alt={song.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white font-bold text-xs">
                AK
              </div>
            )}
          </div>
          <div className="min-w-0">
            <h4 className="font-semibold text-white truncate">{song.title}</h4>
            <p className="text-sm text-gray-400 truncate">{song.artist}</p>
          </div>
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`flex-shrink-0 ${isLiked ? 'text-[var(--electric-purple)]' : 'text-gray-400'} hover:text-[var(--electric-purple)] transition-colors`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>

        {/* Player Controls */}
        <div className="flex-1 max-w-2xl">
          <div className="flex items-center justify-center gap-4 mb-2">
            <button 
              onClick={onPrevious}
              disabled={!onPrevious}
              className="text-gray-400 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l5 5M4 4l5 5"></path>
              </svg>
            </button>
            <button 
              onClick={() => {
                if (onPrevious) onPrevious();
              }}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"></path>
              </svg>
            </button>
            <button
              onClick={togglePlay}
              disabled={!playerRef.current}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-[var(--naruto-orange)] to-[var(--naruto-orange-light)] hover:scale-105 text-white flex items-center justify-center transition-all shadow-lg shadow-[var(--naruto-orange)]/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPlaying ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="ml-1">
                  <path d="M8 5v14l11-7z"></path>
                </svg>
              )}
            </button>
            <button 
              onClick={() => {
                if (onNext) onNext();
              }}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"></path>
              </svg>
            </button>
            <button 
              onClick={onNext}
              disabled={!onNext}
              className="text-gray-400 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 1l4 4-4 4"></path>
                <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
                <path d="M7 23l-4-4 4-4"></path>
                <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
              </svg>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 w-10 text-right">{formatTime(currentTime)}</span>
            <div className="flex-1 h-1 bg-[var(--midnight-blue-light)] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[var(--electric-purple)] to-[var(--electric-purple-light)] rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs text-gray-400 w-10">{song.duration || formatTime(duration)}</span>
          </div>
        </div>

        {/* Volume Control */}
        <div className="hidden md:flex items-center gap-3 w-48">
          <button className="text-gray-400 hover:text-white transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
          </button>
          <div className="flex-1 h-1 bg-[var(--midnight-blue-light)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--electric-purple)] rounded-full transition-all"
              style={{ width: `${volume}%` }}
            />
          </div>
        </div>

        {/* Additional Controls */}
        <div className="flex items-center gap-2">
          <button className="text-gray-400 hover:text-white transition-colors" title="Lyrics">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18V5l12-2v13"></path>
              <circle cx="6" cy="18" r="3"></circle>
              <circle cx="18" cy="16" r="3"></circle>
            </svg>
          </button>
          <button className="text-gray-400 hover:text-white transition-colors" title="Queue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="8" y1="6" x2="21" y2="6"></line>
              <line x1="8" y1="12" x2="21" y2="12"></line>
              <line x1="8" y1="18" x2="21" y2="18"></line>
              <line x1="3" y1="6" x2="3.01" y2="6"></line>
              <line x1="3" y1="12" x2="3.01" y2="12"></line>
              <line x1="3" y1="18" x2="3.01" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}