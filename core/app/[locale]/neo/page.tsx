'use client';

import { Image } from '~/components/image';
import { cn } from '~/lib/utils';
import styles from './page.module.css';
import hero1 from './slide1.webp';
import hero2 from './slide2.webp';
import VideoMedia from '~/components/video-media';
import { useState, useEffect } from 'react';
import type { StaticImageData } from 'next/image';

interface Slide {
  type: 'image' | 'video';
  image?: string | StaticImageData;
  video?: string;
  heading: string;
  subheading: string;
  cta: string;
  ctaLink: string;
}

export default function NeoPage() {
  const slides: Slide[] = [
    {
      type: 'image',
      image: hero1,
      heading: 'DEFY THE WORLD',
      subheading: 'This is your call to',
      cta: 'SHOP DARKWEAR',
      ctaLink: '/collections/outerwear'
    },
    {
      type: 'video',
      video: 'https://neo4ic.com/cdn/shop/videos/c/vp/9be95eae6bb54886a62cf9a364ccd9e7/9be95eae6bb54886a62cf9a364ccd9e7.HD-1080p-7.2Mbps-44905473.mp4?v=0',
      heading: 'ENGINEERED DEATH',
      subheading: 'black on black',
      cta: 'See collection',
      ctaLink: '/collections/black-on-black'
    },
    {
      type: 'image',
      image: hero2,
      heading: 'DEFY THE WORLD',
      subheading: 'This is your call to',
      cta: 'SHOP DARKWEAR',
      ctaLink: '/collections/outerwear'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isTransitioning) {
        setIsTransitioning(true);
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }
    }, 5000);

    return () => clearInterval(timer);
  }, [isTransitioning, slides.length]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [currentSlide]);

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="shopify-section shopify-section--slideshow">
        <div
          className={cn(styles.slideshow, 'slideshow')}
          role="region"
          style={{
            height: '100vh'
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className={cn(
                styles.slideshow__slide,
                'slideshow__slide',
                index === currentSlide && styles['is-selected']
              )}
              role="group"
              style={{
                '--text-color': 'rgb(255, 255, 255)',
                '--border-color': 'rgba(255, 255, 255, 0.15)'
              }}
            >
              <div
                className={cn(styles['content-over-media'], 'content-over-media', styles['content-over-media--fill'])}
                style={{
                  '--content-over-media-content-max-width': '780px',
                  '--content-over-media-gradient-overlay': 'linear-gradient(180deg, rgba(0, 0, 0, 0), rgba(4, 4, 4, 0.65) 100%)'
                }}
              >
                {slide.type === 'image' ? (
                  <Image
                    src={slide.image as string | StaticImageData}
                    alt=""
                    fill
                    className="object-cover"
                    priority={index === currentSlide}
                  />
                ) : (
                  <VideoMedia
                    src={slide.video as string}
                    aspectRatio={1.775}
                    className="w-full h-full"
                  />
                )}

                <div
                  className={cn(styles['slideshow__slide-content'], 'slideshow__slide-content', 'place-self-end-start', 'text-start', 'sm:place-self-end-start', 'sm:text-start')}
                  style={{
                    '--text-color': 'rgb(255, 255, 255)',
                    '--border-color': 'rgba(255, 255, 255, 0.15)'
                  }}
                >
                  <div className={cn(styles.prose, 'prose')}>
                    <p className={cn(styles.h6, 'h6')}>{slide.subheading}</p>
                    <p className={cn(styles.h1, 'h1')}>{slide.heading}</p>
                    <a
                      href={slide.ctaLink}
                      className={cn(styles.button, 'button')}
                      style={{
                        '--button-background': 'rgb(255, 255, 255)',
                        '--button-outline-color': 'rgb(255, 255, 255)',
                        '--button-text-color': 'rgb(0, 0, 0)'
                      }}
                    >
                      {slide.cta}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div
            className={cn(styles['page-dots'], 'page-dots', styles['page-dots--autoplay'])}
            style={{
              '--text-color': 'rgb(255, 255, 255)',
              '--border-color': 'rgba(255, 255, 255, 0.15)'
            }}
          >
            {slides.map((_, index) => (
              <button
                key={index}
                className={cn(styles['tap-area'], 'tap-area')}
                aria-current={index === currentSlide}
                onClick={() => {
                  setIsTransitioning(true);
                  setCurrentSlide(index);
                }}
              >
                <span className="sr-only">Go to item {index + 1}</span>
                <svg
                  className={cn(styles['circular-progress'], 'circular-progress')}
                  height="8"
                  width="8"
                  viewBox="0 0 8 8"
                  style={{ '--stroke-dasharray': '20.420352248335' }}
                >
                  <circle
                    cx="50%"
                    cy="50%"
                    fill="none"
                    stroke-width="1.5"
                    r="3.25"
                    stroke="currentColor"
                    stroke-opacity="0.2"
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    fill="none"
                    stroke-width="1.5"
                    r="3.25"
                    stroke="currentColor"
                    stroke-linecap="round"
                  />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
