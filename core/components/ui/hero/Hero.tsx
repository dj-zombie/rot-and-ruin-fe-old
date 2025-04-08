'use client';

import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
// import Image from 'next/image';
import { Image } from '~/components/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import pentagram from './pentagram.svg';
// import { Suspense } from 'react';

// Performance optimization: Move static variables outside component
const FLICKER_INTERVAL = 5000; // Further increased to reduce rendering cost
const PENTAGRAM_INTERVAL = 15000; // Further increased to reduce rendering cost
const PARALLAX_FACTOR = 0.1; // Further reduced for better performance
const OPACITY_FACTOR = 0.0008; // Further reduced for subtler effect

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  // const [flickerEffect, setFlickerEffect] = useState(false);
  const [showPentagram, setShowPentagram] = useState(true);
  // Use ref for scroll position to avoid re-renders
  const scrollYRef = useRef(0);
  
  // Even more subtle variants for reduced visual cost
  const flickerAnimationVariants = useMemo(() => ({
    normal: { opacity: 1 },
    flicker: { 
      opacity: [1, 0.95, 1, 0.98, 1], // Extremely subtle opacity changes
      transition: { 
        duration: 0.25, 
        times: [0, 0.25, 0.5, 0.75, 1],
        ease: "linear"
      }
    }
  }), []);
  
  // Performance optimization: Use a throttled scroll handler
  // const handleScroll = useCallback(() => {
  //   // Skip if last update was less than 16ms ago (60fps)
  //   const now = Date.now();
  //   if (now - (scrollYRef.current as any) < 16) return;
  //   scrollYRef.current = now;
    
  //   if (heroRef.current) {
  //     const scrollY = window.scrollY;
  //     // Use transform: translate3d for hardware acceleration
  //     heroRef.current.style.transform = `translate3d(0, ${scrollY * PARALLAX_FACTOR}px, 0)`;
  //     heroRef.current.style.opacity = `${1 - scrollY * OPACITY_FACTOR}`;
  //   }
  // }, []);

  const isMobile = useMemo(() => {
    return typeof window !== 'undefined' && window.innerWidth <= 768;
  }, []);

  // Delay initialization of effects for better LCP
  // useEffect(() => {
  //   // Don't start animations until after main content is loaded
  //   const timer = setTimeout(() => {
  //     // Use requestAnimationFrame for flicker effect for better performance
  //     let flickerRAF: number;
  //     let lastFlickerTime = 0;
      
  //     const animateFlicker = (timestamp: number) => {
  //       if (timestamp - lastFlickerTime >= FLICKER_INTERVAL) {
  //         // Reduce probability and intensity of flickering 
  //         const shouldFlicker = Math.random() > 0.9; // Further reduced probability to 10%
  //         setFlickerEffect(shouldFlicker);
  //         lastFlickerTime = timestamp;
  //       }
  //       flickerRAF = requestAnimationFrame(animateFlicker);
  //     };
      
  //     // Pentagram effect with RAF instead of setInterval
  //     let pentagramRAF: number;
  //     let lastPentagramTime = 0;
      
  //     const animatePentagram = (timestamp: number) => {
  //       if (timestamp - lastPentagramTime >= PENTAGRAM_INTERVAL) {
  //         setShowPentagram(prev => !prev);
  //         lastPentagramTime = timestamp;
  //       }
  //       pentagramRAF = requestAnimationFrame(animatePentagram);
  //     };
      
  //     // Start animation loops
  //     flickerRAF = requestAnimationFrame(animateFlicker);
  //     pentagramRAF = requestAnimationFrame(animatePentagram);
      
  //     // Passive scroll listener for better performance
  //     window.addEventListener('scroll', handleScroll, { passive: true });
      
  //     return () => {
  //       cancelAnimationFrame(flickerRAF);
  //       cancelAnimationFrame(pentagramRAF);
  //       window.removeEventListener('scroll', handleScroll);
  //     };
  //   }, 500); // Delay animations by 500ms for better LCP
    
  //   // Clean up the timer if component unmounts
  //   return () => clearTimeout(timer);
  // }, [handleScroll]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Preload critical images with low-quality placeholders */}
      {/* <Image
        // src={isMobile ? "/images/hero-background.jpeg" : "/images/hero-background.jpg"}
        src={isMobile ? "/images/hero-background.jpeg" : "/images/hero-background.jpg"}
        alt="Hero background"
        priority
        width={1}
        height={1}
        quality={1}
        className="absolute opacity-0 pointer-events-none m-0"
      />
      <Image
        // src="/images/rotandruin.png"
        src="https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/rotandruin.png"
        alt=""
        width={400}
        height={400}
        className="absolute opacity-0 pointer-events-none m-0"
      /> */}
      
      {/* Subtle mist overlay */}
      {/* <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent to-black/40 pointer-events-none"></div> */}

      {/* Pentagram background effect - reduced animation complexity */}
      <AnimatePresence>
        {showPentagram && (
          <motion.div 
            className="absolute inset-0 z-10 opacity-10 pointer-events-none" 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 6.66 }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <Image 
                src={pentagram} 
                alt="" 
                width={800} 
                height={800} 
                style={{ width: '100%', maxWidth: '48rem', height: 'auto' }}
                className="animate-rotate-slow"
                loading="lazy"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          // src={isMobile ? "https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/hero-background.jpeg?t=1743411101" : "https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/hero-background.jpg?t=1743411014"}
          src={"https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/hero-background.jpg?t=1743411014"}
          alt="Dark gothic background" 
          fill
          priority={true}
          className="object-cover m-0"
          sizes="100vw"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Blood splatters */}
      {/* <div className="absolute top-20 left-10 md:left-40 w-40 h-40 opacity-20 pointer-events-none">
        <Image 
          src="/images/blood-splatter-1.png" 
          alt="" 
          width={160} 
          height={160} 
          className="w-full h-full object-contain"
          priority={true}
        />
      </div>
      <div className="absolute bottom-40 right-10 md:right-40 w-40 h-40 opacity-20 pointer-events-none">
        <Image 
          src="/images/blood-splatter-2.png" 
          alt="" 
          width={160} 
          height={160} 
          className="w-full h-full object-contain"
          priority={false}
        />
      </div> */}

      {/* Content */}
      <motion.div 
        ref={heroRef}
        className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center"
        initial={{ opacity: 0 }}
        // animate={flickerEffect ? 'flicker' : { opacity: 1 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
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
          className="object-contain"
        />
        {/* <h1 className="gothic-title text-4xl md:text-6xl mb-4 sinister-text">
          ROT AND RUIN
        </h1> */}
        <motion.p 
          className="mb-8 text-gray-300 max-w-md ghost-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Embrace the eternal darkness with our cursed collection of apparel,
          where nightmares manifest in fabric and souls are woven into every thread.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <Link 
            href="/shop-all" 
            className="glowing-btn bg-black/50 text-white px-8 py-3 rounded-sm text-lg uppercase tracking-wider border border-[#8a0303] animate-pulse-glow"
          >
            Descend Into Darkness
          </Link>
        </motion.div>
      </motion.div>

      {/* Blood drip effects */}
      <div className="absolute top-0 left-1/3 w-0.5 h-0 overflow-hidden">
        <div className="w-full bg-[#8a0303] animate-blood-drip"></div>
      </div>
      <div className="absolute top-0 right-1/4 w-0.5 h-0 overflow-hidden">
        <div className="w-full bg-[#8a0303] animate-blood-drip-delayed"></div>
      </div>

      {/* Animated arrow indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
        <motion.div 
          className="animate-bounce"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="opacity-70 text-[#8a0303]"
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
