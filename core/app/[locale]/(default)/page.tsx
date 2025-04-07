import { removeEdgesAndNodes } from '@bigcommerce/catalyst-client';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { getSessionCustomerAccessToken } from '~/auth';
import { client } from '~/client';
import { graphql } from '~/client/graphql';
import { revalidate } from '~/client/revalidate-target';
import { ProductCardCarousel } from '~/components/product-card-carousel';
import { ProductCardCarouselFragment } from '~/components/product-card-carousel/fragment';
import { Slideshow } from '~/components/slideshow';
import Hero from '~/components/ui/hero/Hero';
import ProductImg1 from './product-1.png'
import ProductImg2 from './product-2.png'
import { Suspense } from 'react';
import { Image } from '~/components/image';
import Link from 'next/link';
import SubscribeForm from '~/components/subscribe-form';
import { CustomDesignRequest } from '~/components/ui/custom-request';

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
      <Suspense fallback={<div className="h-screen w-full bg-black"></div>}>
        <Hero />
      </Suspense>


      <div className="mt-2 md:mt-4 mx-auto max-w-lg lg:max-w-7xl container text-center">
        <SubscribeForm />
      </div>
      
      {/* <div className="mx-auto max-w-lg lg:max-w-7xl container bg-black p-2">
        <Slideshow />
      </div> */}

      <div className="mx-2 md:mx-8 my-10">
        <ProductCardCarousel
          products={featuredProducts}
          showCart={true}
          showCompare={false}
          title={t('Carousel.featuredProducts')}
        />
        <ProductCardCarousel
          products={newestProducts}
          showCart={false}
          showCompare={false}
          title={t('Carousel.newestProducts')}
        />
      </div>

      <section className="py-8 px-4 max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl sm:text-3xl gothic-title sinister-text">Limited Edition</h2>
          <p className="text-gray-400">Exclusive designs that disappear into the shadows</p>
        </div>

        <div className="bg-black/40 border border-[#8a0303]/20 p-4 sm:p-8 rounded-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="gothic-title text-2xl sm:text-2xl mb-3">The Crimson Collection</h3>
              <p className="text-gray-300 mb-6">A haunting series of dark elegance and gothic sophistication. Each piece tells a story of the shadows.</p>
              <ul className="mb-6 space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-[#8a0303]">✓</span>
                  <span>Limited run</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#8a0303]">✓</span>
                  <span>Hand-finished details</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#8a0303]">✓</span>
                  <span>Punk and Metal DIY Inspired</span>
                </li>
              </ul>
              <Link href="/shop-all" className="glowing-btn bg-[#8a0303] text-white px-6 py-3 rounded-sm text-sm uppercase tracking-wider inline-block">
                Shop Collection
              </Link>
            </div>
            <div className="relative aspect-square">
              <Image
                src={ProductImg1}
                alt="Crimson Collection"
                width="600"
                height="600"
                className="object-cover rounded-sm"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="order-1">
            <h2 className="gothic-title text-3xl sm:text-3xl mb-4 sinister-text">Our Dark Vision</h2>
            <p className="text-gray-300 mb-4">
              Rot and Ruin was born from the shadows, crafting apparel that embodies the essence of gothic horror and dark aesthetics.
            </p>
            <p className="text-gray-300 mb-6">
              Each piece is designed to evoke the mysterious and macabre, blending classic horror elements with contemporary fashion sensibilities.
            </p>
            <Link href="/about" className="border border-gray-700 hover:border-[#8a0303] text-white px-6 py-2 rounded-sm text-sm uppercase tracking-wider transition-colors inline-block">
              Read Our Story
            </Link>
          </div>
          <div className="order-2 relative aspect-square">
            <Image
              src={ProductImg2}
              alt="About Rot and Ruin"
              width="600"
              height="600"
              className="object-cover rounded-sm"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
        </div>
      </section>
      <div className="mt-2 md:mt-4 mx-auto max-w-6xl container text-center mb-4">
        <CustomDesignRequest isOpen={true} />
      </div>

    </div>
  );
}

export const runtime = 'edge';
