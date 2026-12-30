'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SiSpotify } from 'react-icons/si';
import { ArrowUpRight, X } from 'lucide-react';

interface NowPlayingData {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
  type?: 'track' | 'episode';
  progressMs?: number;
  durationMs?: number;
}

function formatMs(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export default function NowPlaying() {
  const [data, setData] = useState<NowPlayingData | null>(null);
  const [imgError, setImgError] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const receivedAtRef = useRef<number>(Date.now());
  const baseProgressRef = useRef<number>(0);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setImgError(false);
  }, [data?.albumImageUrl]);

  useEffect(() => {
    const fetchNowPlaying = async () => {
      try {
        const res = await fetch('/api/now-playing', { cache: 'no-store' });
        if (res.ok) {
          const json: NowPlayingData = await res.json();
          setData(json);
          receivedAtRef.current = Date.now();
          const initialProgress = json.progressMs ?? 0;
          baseProgressRef.current = initialProgress;
          setElapsedMs(initialProgress);
        }
      } catch {
        // Ignore network errors silently
      }
    };

    fetchNowPlaying();
    const interval = setInterval(fetchNowPlaying, 30000);
    return () => clearInterval(interval);
  }, []);

  // Live progress tick between 30s polls
  useEffect(() => {
    if (!data?.isPlaying || !data.durationMs) return;
    const duration = data.durationMs;

    const tick = setInterval(() => {
      const next = Math.min(
        duration,
        baseProgressRef.current + (Date.now() - receivedAtRef.current),
      );
      setElapsedMs(next);
    }, 1000);

    return () => clearInterval(tick);
  }, [data?.isPlaying, data?.durationMs, data?.title]);

  // Close on Escape or outside click when expanded
  useEffect(() => {
    if (!expanded) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpanded(false);
        setPinned(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setExpanded(false);
        setPinned(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [expanded]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setExpanded(true);
  };

  const handleMouseLeave = () => {
    if (pinned) return;
    closeTimerRef.current = setTimeout(() => {
      setExpanded(false);
    }, 160);
  };

  const durationMs = data?.durationMs ?? 0;
  const progressPercent =
    durationMs > 0 ? Math.min(100, (elapsedMs / durationMs) * 100) : 0;

  const renderDisc = (sizeClass: string, spindleClass: string) => (
    <div
      className={`relative ${sizeClass} rounded-full overflow-hidden shrink-0 border border-[#141513]/15 bg-[#1B3B6F] flex items-center justify-center ${
        !prefersReducedMotion ? 'animate-[spin_12s_linear_infinite]' : ''
      }`}
    >
      {data?.albumImageUrl && !imgError ? (
        <>
          <img
            src={data.albumImageUrl}
            alt={data.album || data.title || 'Album cover'}
            onError={() => setImgError(true)}
            className="size-full object-cover"
          />
          <span
            aria-hidden="true"
            className={`absolute ${spindleClass} rounded-full bg-[#FCFBFA] border border-[#141513]/25`}
          />
        </>
      ) : (
        <div className="relative size-full flex items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-1.5 rounded-full border border-[#F7F5F0]/20"
          />
          <SiSpotify className="text-[#F7F5F0] size-4" aria-hidden="true" />
        </div>
      )}
    </div>
  );

  return (
    <AnimatePresence>
      {data?.isPlaying && (
        <div
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="fixed bottom-[5.75rem] right-4 md:bottom-6 md:right-6 z-40"
        >
          <AnimatePresence mode="wait" initial={false}>
            {!expanded ? (
              <motion.button
                key="collapsed-disc"
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => {
                  setExpanded(true);
                  setPinned(true);
                }}
                aria-expanded={false}
                aria-label={`Now playing: ${data.title || 'Spotify track'}${
                  data.artist ? ` by ${data.artist}` : ''
                }. Open player details`}
                className="group relative flex items-center justify-center size-[52px] rounded-full bg-[#FCFBFA] border border-[#141513]/[0.16] shadow-[0_8px_24px_rgba(20,21,19,0.10)] hover:border-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F4F0]"
              >
                {renderDisc('size-[38px]', 'size-2')}

                {/* Live audio corner indicator */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 size-[18px] rounded-full bg-brand border-2 border-[#FCFBFA] flex items-center justify-center gap-[1.5px]"
                >
                  {[0, 1, 2].map((i) =>
                    prefersReducedMotion ? (
                      <span
                        key={i}
                        className="w-[1.5px] h-[5px] bg-[#F7F5F0] rounded-full"
                      />
                    ) : (
                      <motion.span
                        key={i}
                        animate={{ height: [3, 7, 3] }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.65 + i * 0.18,
                          ease: 'easeInOut',
                        }}
                        className="w-[1.5px] bg-[#F7F5F0] rounded-full"
                      />
                    ),
                  )}
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="expanded-dossier"
                initial={{ opacity: 0, scale: 0.94, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'bottom right' }}
                role="region"
                aria-label="Spotify Now Playing"
                className="w-[276px] sm:w-[292px] rounded-2xl bg-[#FCFBFA] border border-[#141513]/[0.14] shadow-[0_14px_34px_rgba(20,21,19,0.12)] p-3.5"
              >
                {/* Header row */}
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#141513]/[0.08]">
                  <div className="flex items-center gap-1.5">
                    <SiSpotify
                      className="text-brand size-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-brand">
                      {data.type === 'episode' ? 'Listening' : 'Now Playing'}
                    </span>
                    {!prefersReducedMotion && (
                      <div
                        className="flex gap-0.5 items-end h-2.5 ml-0.5"
                        aria-hidden="true"
                      >
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            animate={{ height: [2, 9, 2] }}
                            transition={{
                              repeat: Infinity,
                              duration: 0.6 + i * 0.2,
                              ease: 'easeInOut',
                            }}
                            className="w-0.5 bg-brand rounded-full"
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setExpanded(false);
                      setPinned(false);
                    }}
                    aria-label="Collapse now playing card"
                    className="size-6 -mr-1 rounded-md flex items-center justify-center text-[#5A5850] hover:text-[#141513] hover:bg-[#EAE8E1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Track info */}
                <div className="flex items-center gap-3 pt-3">
                  {renderDisc('size-11', 'size-2.5')}

                  <div className="min-w-0 flex-1">
                    <p
                      title={data.title}
                      className="text-[13px] font-semibold text-[#141513] leading-snug truncate"
                    >
                      {data.title}
                    </p>
                    <p
                      title={data.artist}
                      className="text-xs text-[#5A5850] truncate mt-0.5"
                    >
                      {data.artist}
                    </p>
                  </div>
                </div>

                {/* Real playback progress bar */}
                {durationMs > 0 && (
                  <div className="mt-3">
                    <div
                      className="h-1 w-full rounded-full bg-[#EAE8E1] overflow-hidden"
                      role="progressbar"
                      aria-label="Track progress"
                      aria-valuemin={0}
                      aria-valuemax={Math.round(durationMs / 1000)}
                      aria-valuenow={Math.round(elapsedMs / 1000)}
                    >
                      <div
                        className="h-full rounded-full bg-brand transition-[width] duration-1000 ease-linear"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono tabular-nums text-[#5A5850]">
                      <span>{formatMs(elapsedMs)}</span>
                      <span>{formatMs(durationMs)}</span>
                    </div>
                  </div>
                )}

                {/* Footer link */}
                <div className="mt-2.5 pt-2.5 border-t border-[#141513]/[0.08] flex items-center justify-between">
                  <span className="text-[11px] text-[#5A5850] truncate max-w-[140px]">
                    {data.album || 'Spotify'}
                  </span>
                  <a
                    href={data.songUrl || 'https://open.spotify.com'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-brand hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
                  >
                    Open on Spotify
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
}
