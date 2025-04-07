import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { Image } from '~/components/image';
import { cn } from '~/lib/utils';
import { motion } from 'framer-motion';

interface Image {
  src: string;
  altText: string;
}

interface Props {
  className?: string;
  defaultImageIndex?: number;
  images: Image[];
}

const Gallery = ({ className, images, defaultImageIndex = 0 }: Props) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(defaultImageIndex);
  const t = useTranslations('Product.Gallery');

  const selectedImage = images.length > 0 ? images[selectedImageIndex] : undefined;

  return (
    <div aria-live="polite" className={className}>
      <figure className="relative aspect-shirt h-full w-full">
        {selectedImage ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative w-full h-full"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-full"
            >
              <Image
                alt={selectedImage.altText}
                className="h-full w-full object-contain"
                fill
                priority={true}
                sizes="(min-width: 1024px) 50vw, 100vw"
                src={selectedImage.src}
              />
            </motion.div>
          </motion.div>
        ) : (
          <div className="flex aspect-square items-center justify-center bg-gray-200">
            <div className="text-base font-semibold text-gray-500">Coming soon</div>
          </div>
        )}

        {images.length > 1 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="absolute top-1/2 flex w-full -translate-y-1/2 justify-between px-5 sm:px-0"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label={t('previous')}
              className="focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
              onClick={() =>
                setSelectedImageIndex((prev) => {
                  if (prev === 0) {
                    return images.length - 1;
                  }
                  return prev - 1;
                })
              }
            >
              <ChevronLeft className="h-6 w-6" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label={t('next')}
              className="focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
              onClick={() =>
                setSelectedImageIndex((prev) => {
                  if (prev === images.length - 1) {
                    return 0;
                  }
                  return prev + 1;
                })
              }
            >
              <ChevronRight className="h-6 w-6" />
            </motion.button>
          </motion.div>
        )}
      </figure>

      <nav
        aria-label={t('thumbnailNavigation')}
        className="mt-3 flex w-full flex-wrap items-center gap-4 px-6 py-1 sm:px-1 md:mt-5 md:gap-6"
      >
        {images.map((image, index) => {
          const isActive = selectedImageIndex === index;

          return (
            <motion.button
              key={image.src}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label={t('enlarge')}
              aria-pressed={isActive}
              className="inline-block flex-shrink-0 flex-grow-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 md:h-24 md:w-24"
              onClick={() => {
                setSelectedImageIndex(index);
              }}
            >
              <motion.div 
                layout
                className={cn(
                  'flex w-full cursor-pointer items-center justify-center object-contain transition-all duration-300',
                  isActive && ''
                )}
              >
                <Image
                  alt={image.altText}
                  className="w-full object-contain"
                  height={120}
                  priority={true}
                  src={image.src}
                  width={120}
                />
              </motion.div>
            </motion.button>
          );
        })}
      </nav>
    </div>
  );
};

export { Gallery };
