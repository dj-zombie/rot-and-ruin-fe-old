'use client';

import { CSSProperties, ReactNode, useRef, useEffect, useState } from 'react';
import { cn } from '~/lib/utils';
import { Image } from '~/components/image';

interface BackgroundImageProps {
  /** Image URL */
  src: string;

  /** Alternative text for accessibility */
  alt?: string;

  /** Optional blur URL for image placeholder */
  blurDataURL?: string;

  /** Additional classNames to apply */
  className?: string;

  /** How the image should be positioned */
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right';

  /** How the image should be sized */
  size?: 'cover' | 'contain' | 'fill';

  /** Whether to apply a dark overlay */
  overlay?: boolean | 'light' | 'dark' | 'gradient';

  /** Children to render on top of the background */
  children?: ReactNode;

  /** Custom styles */
  style?: CSSProperties;

  /** Whether the image is a priority image */
  priority?: boolean;

  /** Quality of the image (1-100) */
  quality?: number;

  /** Enable parallax effect (default: false) */
  parallax?: boolean;

  /** Parallax speed factor (default: 0.2) - higher values = more movement */
  parallaxFactor?: number;

  /** Direction of parallax movement */
  parallaxDirection?: 'up' | 'down';
}

export const BackgroundImage = ({
  src,
  alt = 'Background image',
  blurDataURL,
  className,
  position = 'center',
  size = 'cover',
  overlay = false,
  children,
  style,
  priority = false,
  quality = 85,
  parallax = false,
  parallaxFactor = 0.2,
  parallaxDirection = 'down',
}: BackgroundImageProps) => {
  // Create refs for the container and image elements
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // Track scroll position for performant parallax
  const [scrollPosition, setScrollPosition] = useState(0);
  const [containerTop, setContainerTop] = useState(0);
  const [windowHeight, setWindowHeight] = useState(0);
  const [initialRender, setInitialRender] = useState(true);

  // Setup scroll handler
  useEffect(() => {
    if (!parallax) return;

    // Calculate initial container position
    const updateContainerPosition = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerTop(rect.top + window.scrollY);
        setWindowHeight(window.innerHeight);
      }
    };

    // Update scroll position
    const handleScroll = () => {
      if (ticking.current) return;

      // Use requestAnimationFrame for better performance
      window.requestAnimationFrame(() => {
        setScrollPosition(window.scrollY);
        ticking.current = false;
      });

      ticking.current = true;
    };

    // Handle window resize
    const handleResize = () => {
      updateContainerPosition();
    };

    // Get initial measurements
    updateContainerPosition();
    setScrollPosition(window.scrollY);
    setInitialRender(false);

    // Register event listeners
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [parallax, initialRender]);

  // Reference for throttling
  const ticking = useRef(false);

  // Calculate parallax transform
  useEffect(() => {
    if (!parallax || initialRender || !imageRef.current || !containerRef.current) return;

    const containerHeight = containerRef.current.offsetHeight;
    const imageHeight = containerHeight + containerHeight * parallaxFactor * 2;

    // Calculate how much of the container is visible in the viewport
    const containerVisibleTop = Math.max(0, containerTop - scrollPosition);
    const containerVisibleBottom =
      Math.min(containerTop + containerHeight, scrollPosition + windowHeight) - containerTop;

    // Only apply parallax if container is in view
    if (containerVisibleTop <= windowHeight && containerVisibleBottom >= 0) {
      // Calculate the position as a value between 0 and 1 representing progress through the section
      const progressThroughContainer =
        (scrollPosition - (containerTop - windowHeight)) / (containerHeight + windowHeight);

      // Calculate the Y offset for the parallax effect
      const parallaxOffset = progressThroughContainer * containerHeight * parallaxFactor;

      // Apply transform based on direction
      const yOffset = parallaxDirection === 'down' ? parallaxOffset : -parallaxOffset;

      imageRef.current.style.height = `${imageHeight}px`;
      imageRef.current.style.transform = `translate3d(0, ${yOffset}px, 0)`;
    }
  }, [
    scrollPosition,
    containerTop,
    windowHeight,
    parallax,
    parallaxFactor,
    parallaxDirection,
    initialRender,
  ]);

  // Define position class based on the position prop
  const positionClass = {
    center: 'object-center',
    top: 'object-top',
    bottom: 'object-bottom',
    left: 'object-left',
    right: 'object-right',
  }[position];

  // Define size class based on the size prop
  const sizeClass = {
    cover: 'object-cover',
    contain: 'object-contain',
    fill: 'object-fill',
  }[size];

  // Define overlay based on the overlay prop
  const overlayElement = overlay ? (
    <div
      className={cn(
        'absolute inset-0 z-10',
        overlay === 'light' && 'bg-white/30',
        overlay === 'dark' && 'bg-black/50',
        overlay === 'gradient' && 'bg-gradient-to-b from-transparent to-black/70',
        overlay === true && 'bg-black/30', // Default overlay
      )}
    />
  ) : null;

  return (
    <div
      ref={containerRef}
      className={cn('relative h-full w-full overflow-hidden', className)}
      style={style}
    >
      {/* Background Image with parallax */}
      <div
        ref={imageRef}
        className={cn(
          'absolute inset-0 z-0',
          parallax && 'will-change-transform', // Optimize for animations
        )}
        style={
          parallax
            ? {
                height: 'calc(100% + 40%)',
                top: '-20%',
              }
            : undefined
        }
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          quality={quality}
          placeholder={blurDataURL ? 'blur' : undefined}
          blurDataURL={blurDataURL}
          className={cn('m-0 h-full w-full', positionClass, sizeClass)}
          sizes="100vw"
        />
      </div>

      {/* Optional overlay */}
      {overlayElement}

      {/* Content */}
      {children && <div className="relative z-20">{children}</div>}
    </div>
  );
};
