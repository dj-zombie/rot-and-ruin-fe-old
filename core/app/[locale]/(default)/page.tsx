import { removeEdgesAndNodes } from '@bigcommerce/catalyst-client';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Skull } from 'lucide-react';

import { getSessionCustomerAccessToken } from '~/auth';
import { client } from '~/client';
import { graphql } from '~/client/graphql';
import { revalidate } from '~/client/revalidate-target';
import { ProductCardCarousel } from '~/components/product-card-carousel';
import { ProductCardCarouselFragment } from '~/components/product-card-carousel/fragment';
import { Slideshow } from '~/components/slideshow';
import Hero from '~/components/ui/hero/Hero';
import ProductImg1 from './product-1.png';
import ProductImg2 from './product-2.png';
import { Suspense } from 'react';
import { Image } from '~/components/image';
import Link from 'next/link';
import SubscribeForm from '~/components/subscribe-form';
import { CustomDesignRequest } from '~/components/ui/custom-request';
import { SubscribeDialog } from '~/components/subscribe-dialog';
import { BackgroundImage } from '~/components/ui/background-image';

const HomePageQuery = graphql(
  `
    query HomePageQuery {
      site {
        newestProducts(first: 12) {
          edges {
            node {
              ...ProductCardCarouselFragment
            }
          }
        }
        featuredProducts(first: 12) {
          edges {
            node {
              ...ProductCardCarouselFragment
            }
          }
        }
      }
    }
  `,
  [ProductCardCarouselFragment],
);

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function Home({ params }: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations('Home');
  const customerAccessToken = await getSessionCustomerAccessToken();

  const { data } = await client.fetch({
    document: HomePageQuery,
    customerAccessToken,
    fetchOptions: customerAccessToken ? { cache: 'no-store' } : { next: { revalidate } },
  });

  const featuredProducts = removeEdgesAndNodes(data.site.featuredProducts);
  const newestProducts = removeEdgesAndNodes(data.site.newestProducts);

  return (
    <div className="">
      <Suspense fallback={<div className="mt-4 h-screen w-full bg-black"></div>}>
        <Hero />
      </Suspense>
      <div>
        <BackgroundImage
          src="https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/hero-background.jpg"
          overlay="gradient"
          priority={true}
          className="vignette-dramatic h-[100vh]"
          parallax={true}
          parallaxDirection="up"
          parallaxFactor={0.25}
        >
          <div className="flex h-full h-screen flex-col items-center justify-center p-8 text-center text-white">
            <h1 className="text-gothic font-secondary sinister-text animate-flicker mb-4 text-8xl">
              Batty von Bat
            </h1>
            <h1 className="text-gothic font-secondary mb-4 text-5xl">Collection</h1>
            <p className="mb-8 max-w-md text-xl">
              Enter the fadded glamour of Batty von Bat's world, where old Hollywood haunts meet
              gothic romance. The mind behind our Rot and Ruin collection, she weaves undead
              elegance with retro horror-lace, and satin. Each piece is a love letter from the
              grave, stitched with nostalgia and the macabre.
              {/* Step into the cryptic mind of Batty von Bat, the twisted visionary behind our most
              unhinged designs in the Rot and Ruin collection. With a flair for the macabre and a
              taste for the theatrical, Batty channels undead glam, retro horror, and apocalyptic
              punk into every piece she touches. Her art drips with blood-soaked nostalgia and
              neon-lit chaos—where razor fangs meet rave strobes, and fashion crawls straight from
              the grave. From haunted romance to gorecore grit, Batty von Bat brings the pulse of
              our undead universe to life. */}
            </p>
            <Link href="/batty">
              <button className="glowing-btn animate-pulse-glow rounded-sm border border-[#8a0303] bg-black/50 px-8 py-3 text-lg uppercase tracking-wider text-white">
                Shop Now
              </button>
            </Link>
          </div>
        </BackgroundImage>
      </div>
      <div className="mt-4">
        <ProductCardCarousel
          products={featuredProducts}
          showCart={true}
          showCompare={false}
          title={t('Carousel.featuredProducts')}
        />

        <BackgroundImage
          src="https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/red-satanic.jpg"
          overlay="gradient"
          priority={true}
          parallax={true}
          parallaxFactor={0.5}
          className="vignette-dramatic h-[100vh]"
        >
          <div className="flex h-full h-screen flex-col items-center justify-center p-8 text-center text-white">
            <h1 className="text-gothic font-secondary sinister-text animate-flicker mb-4 bg-black p-8 text-6xl">
              ZOMBIE
            </h1>
            <h1 className="text-gothic font-secondary mb-4 text-3xl">Collection</h1>
            <p className="mb-8 max-w-md text-xl">
              Rot and Ruin’s core architect, ZOMBIE, designs like a virus—infectious, raw, and
              engineered to survive the fallout. His work is forged in the fire of post-apocalyptic
              basslines, blood-slick dancefloors, and broken machines still twitching with life.
              Think glitch-soaked textures, industrial decay, and cyberpunk nightmares wrapped in
              razorwire aesthetics.
            </p>
            <Link href="/zombie">
              <button className="glowing-btn animate-pulse-glow rounded-sm border border-[#8a0303] bg-black/50 px-8 py-3 text-lg uppercase tracking-wider text-white">
                Shop Now
              </button>
            </Link>
          </div>
        </BackgroundImage>

        {/* <ProductCardCarousel
          products={newestProducts}
          showCart={false}
          showCompare={false}
          title={t('Carousel.newestProducts')}
        /> */}
      </div>

      <BackgroundImage
        src="https://cdn11.bigcommerce.com/s-mutvlwc6k7/images/stencil/original/image-manager/hero-background.jpg"
        overlay="gradient"
        priority={true}
        className="h-[100vh]"
        parallax={true}
        parallaxFactor={0.25}
      >
        <div className="flex h-full h-screen flex-col items-center justify-center p-8 text-center text-white">
          <h1 className="text-gothic font-secondary mb-4 mt-8 text-6xl">Limited Rot</h1>
          <p className="mb-8 max-w-md text-xl">
            One of a kind. Never restocked. Always handmade. Each piece in the Limited Rot
            collection is crafted by hand, destroyed with intention, and made to exist only once.
            These are one-of-one garments — no duplicates, no reruns. Once it's gone, it stays gone.
            Perfectly imperfect. Beautifully broken. Wear it like the last thing you’ll ever wear.
          </p>
          <Link href="/limited-rot">
            <button className="rounded-md bg-white px-6 py-3 font-medium text-black">
              Get Yours — Just One
            </button>
          </Link>
        </div>
      </BackgroundImage>
      <div className="container mx-auto mb-8 mt-2 max-w-lg text-center md:mt-4 lg:max-w-6xl">
        <Link href="/shop-all">
          <button className="font-secondary glowing-btn animate-pulse-glow relative flex w-full items-center justify-center rounded-sm border-2 border-[#8a0303] bg-[#8a0303] px-[20px] py-2.5 text-4xl uppercase tracking-wider text-white focus-visible:outline-none disabled:border-gray-400">
            <Skull className="mr-4 text-white" />
            Shop All Products
            <Skull className="ml-4 text-white" />
          </button>
        </Link>
      </div>

      <hr />

      <div className="container mx-auto mt-2 max-w-lg text-center md:mt-4 lg:max-w-6xl">
        <SubscribeForm />
      </div>

      <div className="container mx-auto mb-4 mt-2 max-w-6xl text-center md:mt-4">
        <CustomDesignRequest isOpen={true} />
      </div>
    </div>
  );
}

export const runtime = 'edge';
