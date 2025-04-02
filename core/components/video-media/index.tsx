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
        '--play-button-background': '#000000',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'scale(1)' : 'scale(0.95)',
        transition: 'opacity 0.3s ease, transform 0.3s ease',
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden'
      }}
    >
      <video
        ref={videoRef}
        playsInline
        muted
        preload="metadata"
        autoPlay
        loop
        className="w-full h-full object-cover"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover'
        }}
      >
        <source src={src} type="video/mp4" />
        {poster && (
          <img
            src={poster}
            alt="Video preview"
            className="w-full h-full object-cover"
            style={{ display: isLoaded ? 'none' : 'block' }}
          />
        )}
      </video>
    </div>
  );
}
