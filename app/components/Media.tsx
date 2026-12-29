'use client';

import ReactPlayer from 'react-player';
import { useState, useEffect } from 'react';

export default function MediaPlayer({ url }: { url: string }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="relative aspect-video w-full rounded-xl bg-[#EAE8E1] flex items-center justify-center text-xs text-[#5A5850]">
        Loading walkthrough...
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#141513]">
      <ReactPlayer
        controls={true}
        url={url}
        playing={false}
        width="100%"
        height="100%"
        className="absolute inset-0"
      />
    </div>
  );
}
