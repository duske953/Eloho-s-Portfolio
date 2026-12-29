'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SiSpotify } from 'react-icons/si';

interface NowPlayingData {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
  type?: 'track' | 'episode';
}

export default function NowPlaying() {
  const [data, setData] = useState<NowPlayingData | null>(null);

  useEffect(() => {
    const fetchNowPlaying = async () => {
      try {
        const res = await fetch('/api/now-playing');
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch {
        // Ignore network errors silently
      }
    };

    fetchNowPlaying();
    const interval = setInterval(fetchNowPlaying, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {data?.isPlaying && (
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -40, opacity: 0 }}
          className="fixed bottom-6 left-6 z-40 hidden md:block"
        >
          <a
            href={data.songUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#FCFBFA] border border-[#141513]/[0.14] workflow-card p-2 pr-4 rounded-full hover:border-brand transition-colors"
          >
            <div className="relative size-9 overflow-hidden rounded-full border border-[#141513]/15 shrink-0">
              <img
                src={data.albumImageUrl}
                alt={data.album || 'Album cover'}
                className="size-full object-cover"
              />
            </div>

            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5">
                <SiSpotify className="text-brand size-3" aria-hidden="true" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-brand">
                  {data.type === 'episode' ? 'Listening' : 'Now Playing'}
                </span>
              </div>
              <p className="text-xs font-medium text-[#141513] truncate max-w-[140px]">
                {data.title}
              </p>
              <p className="text-[11px] text-[#5A5850] truncate max-w-[140px]">
                {data.artist}
              </p>
            </div>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
