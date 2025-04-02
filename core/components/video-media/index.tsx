'use client';

import { useState, useEffect, useRef } from 'react';
import Image from '~/components/image';

interface VideoMediaProps {
  src: string;
  poster?: string;
  aspectRatio?: number;
  className?: string;
}

export default function VideoMedia({ src, poster, aspectRatio = 1.775, className }: VideoMediaProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.addEventListener('loadedmetadata', () => setIsLoaded(true));
      video.addEventListener('play', () => setIsPlaying(true));
      video.addEventListener('pause', () => setIsPlaying(false));
      video.addEventListener('canplay', () => video.play());

      // Ensure video plays on mount
      video.play().catch(() => {});

      return () => {
        video.removeEventListener('loadedmetadata', () => setIsLoaded(true));
        video.removeEventListener('play', () => setIsPlaying(true));
        video.removeEventListener('pause', () => setIsPlaying(false));
        video.removeEventListener('canplay', () => video.play());
      };
    }
  }, []);

  return (
    <div
      className={`relative ${className}`}
      style={{
        '--aspect-ratio': aspectRatio,
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover'
        }}
      />
    </div>
  );
}
