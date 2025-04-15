import { ReactNode } from 'react';

import { Image } from '~/components/image';
import { Link } from '~/components/link';
import { cn } from '~/lib/utils';

import { Compare } from './compare';

interface Image {
  altText: string;
  src: string;
}

type Price =
  | string
  | {
      type: 'sale';
      currentValue: string;
      previousValue: string;
    }
  | {
      type: 'range';
      minValue: string;
      maxValue: string;
    };

interface Product {
  id: string;
  name: string;
  href: string;
  image?: Image;
  price?: Price;
  subtitle?: string;
  badge?: string;
}

interface Props extends Product {
  addToCart?: ReactNode;
  className?: string;
  imagePriority?: boolean;
  imageSize?: 'square' | 'tall' | 'wide';
  showCompare?: boolean;
}

const ProductCard = ({
  addToCart,
  className,
  image,
  imagePriority = false,
  imageSize,
  href,
  price,
  id,
  showCompare = true,
  subtitle,
  name,
  ...props
}: Props) => (
  <Link
    className="focus-visible:outline-primary/20 h-full w-full hover:no-underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:ring-0"
    href={href}
  >
    <div
      className={cn(
        'product-card group relative flex w-full flex-col overflow-visible p-2 md:p-4',
        className,
      )}
      {...props}
    >
      <div className="relative flex justify-center pb-10">
        <div
          className={cn('relative flex-auto', {
            'aspect-square': imageSize === 'square',
            'aspect-[4/5]': imageSize === 'tall',
            // 'aspect-[7/5]': imageSize === 'wide',
            'aspect-[7/9]': imageSize === 'wide',
          })}
        >
          {image ? (
            <Image
              alt={image.altText}
              // className="object-contain"
              className="object-cover"
              fill
              priority={imagePriority}
              sizes="(max-width: 768px) 50vw, (max-width: 1536px) 25vw, 500px"
              src={image.src}
            />
          ) : (
            <div className="h-full w-full bg-gray-200" />
          )}
        </div>
      </div>
      <div className={cn('flex flex-1 flex-col gap-1', Boolean(addToCart) && 'justify-end')}>
        {/* {subtitle ? <p className="text-base text-gray-500 text-center">{subtitle}</p> : null} */}
        <h3 className="font-secondary text-base! lg:text-xl! text-center text-white">
          <Link
            className="focus-visible:outline-primary/20 hover:no-underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:ring-0"
            href={href}
          >
            <span aria-hidden="true" className="absolute inset-0 bottom-20" />
            {name}
          </Link>
        </h3>
        <div className="ghost-text pt-1 text-center text-xl">
          {Boolean(price) &&
            (typeof price === 'object' ? (
              <p className="flex flex-col gap-1">
                {price.type === 'range' && (
                  <span>
                    {price.minValue} - {price.maxValue}
                  </span>
                )}

                {price.type === 'sale' && (
                  <>
                    <span>
                      Was: <span className="line-through">{price.previousValue}</span>
                    </span>
                    <span>Now: {price.currentValue}</span>
                  </>
                )}
              </p>
            ) : (
              <span>{price}</span>
            ))}

          {showCompare && <Compare id={id} image={image} name={name} />}
        </div>
      </div>
      {addToCart}
    </div>
  </Link>
);

ProductCard.displayName = 'ProductCard';

export { ProductCard, type Price };
