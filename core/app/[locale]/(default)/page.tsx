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
import ProductImg1 from './product-1.png';
import ProductImg2 from './product-2.png';
import { Suspense } from 'react';
import { Image } from '~/components/image';
import Link from 'next/link';
import SubscribeForm from '~/components/subscribe-form';
import { CustomDesignRequest } from '~/components/ui/custom-request';
import { SubscribeDialog } from '~/components/subscribe-dialog';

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

      {/* <SubscribeDialog /> */}

      {/* <div className="mx-auto max-w-lg lg:max-w-7xl container bg-black p-2">
        <Slideshow />
      </div> */}

      <div className="mx-2 my-10 md:mx-8">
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

      <div className="container mx-auto mt-2 max-w-lg text-center md:mt-4 lg:max-w-7xl">
        <SubscribeForm />
      </div>

      <div className="container mx-auto mb-4 mt-2 max-w-6xl text-center md:mt-4">
        <CustomDesignRequest isOpen={true} />
      </div>
    </div>
  );
}

export const runtime = 'edge';
