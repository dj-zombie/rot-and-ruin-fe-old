'use client';

import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { Image } from '~/components/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import pentagram from './Baphosimb.svg';
import video1 from './hell-bg.mp4';
import video2 from './hell-bg-2.webm';
// import video3 from './priest-bg.webm';

// Import additional video files here
// import video2 from './ritual.mp4';
// import video3 from './darkness.mp4';

// Performance optimization: Move static variables outside component
const FLICKER_INTERVAL = 5000;
const PENTAGRAM_INTERVAL = 15000;
const PARALLAX_FACTOR = 0.1;
const OPACITY_FACTOR = 0.0008;

// Array of background images to randomly select from
const BACKGROUND_IMAGES = [
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/hero-background.jpg',
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/red-satanic.jpg',
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/red-satanic-2.jpg',
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/zombie6069-a-massive-biomechanical-throne-sits-at-the-center-2-7e74-4861-94d4-e194c538e844-0.png',
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/zombie6069-a-massive-biomechanical-throne-sits-at-the-center-2-77e74-4861-94d4-e194c538e844-0.png',
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/zombie6069-a-massive-biomechanical-throne-sits-at-the-center-443bf4b4-7e74-4861-94d4-e194c538e844-0.png',
];

// Array of mobile background images
const MOBILE_BACKGROUND_IMAGES = [
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/hero-background.jpeg?t=1743411101',
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/red-satanic.jpg?t=1744871460',
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/red-satanic-2.jpg?t=1744871461',
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/zombie6069-a-massive-biomechanical-throne-sits-at-the-center-2-7e74-4861-94d4-e194c538e844-0.png?',
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/zombie6069-a-massive-biomechanical-throne-sits-at-the-center-2-77e74-4861-94d4-e194c538e844-0.png',
  'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/zombie6069-a-massive-biomechanical-throne-sits-at-the-center-443bf4b4-7e74-4861-94d4-e194c538e844-0.png',
];

// Array of background videos using imported video files
const BACKGROUND_VIDEOS = [
  {
    src: video1,
    poster:
      'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/hero-background.jpg',
  },
  {
    src: video2,
    poster:
      'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/red-satanic.jpg',
  },
  // {
  //   src: video3,
  //   poster:
  //     'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/red-satanic-2.jpg',
  // },
  // {
  //   src: video4,
  //   poster:
  //     'https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/red-satanic-2.jpg',
  // },
];

// Probability of selecting a video (0-1)
const VIDEO_PROBABILITY = 0.5; // 50% chance of selecting a video

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showPentagram, setShowPentagram] = useState(true);
  const scrollYRef = useRef(0);

  // State for the randomly selected background
  const [backgroundMedia, setBackgroundMedia] = useState<{
    type: 'image' | 'video';
    source: string | any; // Accept both string and imported video files
    poster?: string;
  } | null>(null);

  // Check if we're on mobile
  const isMobile = useMemo(() => {
    return typeof window !== 'undefined' && window.innerWidth <= 768;
  }, []);

  // Flickering animation variants
  const flickerAnimationVariants = useMemo(
    () => ({
      normal: { opacity: 1 },
      flicker: {
        opacity: [1, 0.95, 1, 0.98, 1],
        transition: {
          duration: 0.25,
          times: [0, 0.25, 0.5, 0.75, 1],
          ease: 'linear',
        },
      },
    }),
    [],
  );

  // Select a random background media when the component mounts
  useEffect(() => {
    // Decide if we should use a video based on probability
    const useVideo = Math.random() < VIDEO_PROBABILITY && BACKGROUND_VIDEOS.length > 0;

    if (useVideo) {
      // Choose a random video
      const randomIndex = Math.floor(Math.random() * BACKGROUND_VIDEOS.length);
      const video = BACKGROUND_VIDEOS[randomIndex];

      setBackgroundMedia({
        type: 'video',
        source: video.src,
        poster: video.poster,
      });
    } else {
      // Choose the appropriate image array based on device
      const imageArray = isMobile ? MOBILE_BACKGROUND_IMAGES : BACKGROUND_IMAGES;

      // Get a random index
      const randomIndex = Math.floor(Math.random() * imageArray.length);

      // Set the random background image
      setBackgroundMedia({
        type: 'image',
        source: imageArray[randomIndex],
      });
    }
  }, [isMobile]);

  // Handle video loading and play
  useEffect(() => {
    if (backgroundMedia?.type === 'video' && videoRef.current) {
      // Try to autoplay the video
      const playVideo = async () => {
        try {
          await videoRef.current?.play();
        } catch (error) {
          console.log('Autoplay prevented:', error);
          // Fallback to poster image if autoplay is blocked
        }
      };

      playVideo();
    }
  }, [backgroundMedia]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Pentagram background effect */}
      <AnimatePresence>
        {showPentagram && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 opacity-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 6.66 }}
          >
            <div className="flex h-full w-full items-center justify-center">
              <Image
                src={pentagram}
                alt=""
                width={1200}
                height={1200}
                style={{ width: '100%', maxWidth: '66.6rem', height: 'auto' }}
                className="animate-rotate-slow"
                loading="lazy"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Media (Image or Video) */}
      <div className="absolute inset-0 z-0">
        {backgroundMedia?.type === 'image' ? (
          <Image
            src={backgroundMedia.source}
            alt="Dark gothic background"
            fill
            priority={true}
            className="m-0 object-cover"
            sizes="100vw"
            style={{ width: '100%', height: '100%' }}
          />
        ) : backgroundMedia?.type === 'video' ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={backgroundMedia.poster}
          >
            {/* Determine the video type dynamically */}
            {backgroundMedia.source.endsWith('.mp4') ? (
              <source src={backgroundMedia.source} type="video/mp4" />
            ) : backgroundMedia.source.endsWith('.webm') ? (
              <source src={backgroundMedia.source} type="video/webm" />
            ) : null}
            {/* Fallback text */}
            Your browser does not support the video tag.
          </video>
        ) : null}
      </div>

      {/* Content */}
      <motion.div
        ref={heroRef}
        className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.0 }}
        variants={flickerAnimationVariants}
      >
        <Image
          src="https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/rot-and-ruin.png?t=1744080875"
          alt="Rot and Ruin logo"
          width={600}
          height={600}
          priority={true}
          quality={90}
          loading="eager"
          className="animate-float-delayed object-contain"
        />
        <motion.p
          className="ghost-text mb-4 max-w-md text-xl text-gray-300 md:-mt-20 md:mb-8 md:text-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Embrace the eternal darkness with our cursed collection of apparel, where nightmares
          manifest in fabric and souls are woven into every thread.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <Link
            href="/shop-all"
            className="glowing-btn animate-pulse-glow rounded-sm border border-[#8a0303] bg-black/50 px-8 py-3 text-lg uppercase tracking-wider text-white"
          >
            Descend Into Darkness
          </Link>
        </motion.div>
      </motion.div>

      {/* Animated arrow indicator */}
      <div className="absolute bottom-0 left-1/2 z-10 h-[38px] w-[38px] -translate-x-1/2 transform">
        <motion.div
          className="animate-bounce"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          <svg
            width="148"
            height="148"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#ef4444] opacity-100"
          >
            <path
              d="M7 13L12 18L17 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7 7L12 12L17 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
