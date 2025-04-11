import { removeEdgesAndNodes } from '@bigcommerce/catalyst-client';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Suspense } from 'react';

import { Breadcrumbs } from '~/components/breadcrumbs';

import { Description } from './_components/description';
import { Details } from './_components/details';
import { Gallery } from './_components/gallery';
import { ProductViewed } from './_components/product-viewed';
import { RelatedProducts } from './_components/related-products';
import { Reviews } from './_components/reviews';
import { Warranty } from './_components/warranty';
import { getProduct } from './page-data';
import { CustomDesignRequest } from '~/components/ui/custom-request';
import { ProductShare } from '~/components/product-share';


interface Props {
  params: Promise<{ slug: string; locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function getOptionValueIds({ searchParams }: { searchParams: Awaited<Props['searchParams']> }) {
  const { slug, ...options } = searchParams;

  return Object.keys(options)
    .map((option) => ({
      optionEntityId: Number(option),
      valueEntityId: Number(searchParams[option]),
    }))
    .filter(
      (option) => !Number.isNaN(option.optionEntityId) && !Number.isNaN(option.valueEntityId),
    );
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const productId = Number(params.slug);
  const optionValueIds = getOptionValueIds({ searchParams });

  const product = await getProduct({
    entityId: productId,
    optionValueIds,
    useDefaultOptionSelections: true,
  });

  if (!product) {
    return {};
  }

  const { pageTitle, metaDescription, metaKeywords } = product.seo;
  const { url, altText: alt } = product.defaultImage || {};

  return {
    title: pageTitle || product.name,
    description: metaDescription || `${product.plainTextDescription.slice(0, 150)}...`,
    keywords: metaKeywords ? metaKeywords.split(',') : null,
    openGraph: url
      ? {
          images: [
            {
              url,
              alt,
            },
          ],
        }
      : null,
  };
}

export default async function Product(props: Props) {
  const searchParams = await props.searchParams;
  const params = await props.params;

  const { locale, slug } = params;

  setRequestLocale(locale);

  const t = await getTranslations('Product');

  const productId = Number(slug);

  const optionValueIds = getOptionValueIds({ searchParams });

  const product = await getProduct({
    entityId: productId,
    optionValueIds,
    useDefaultOptionSelections: true,
  });

  if (!product) {
    return notFound();
  }

  const category = removeEdgesAndNodes(product.categories).at(0);
  console.log(product);

  return (
    <>
      {category && <Breadcrumbs category={category} />}

      <div className="mb-12 mt-20 grid lg:grid lg:grid-cols-2 lg:gap-4 px-4 md:px-10">
        {/* <div className="order-last sm:order-first"> */}
        <div className="">
          <Gallery product={product} />
        </div>
        <div className="">
          {product.brand && (
            <p className="mb-2 font-semibold uppercase text-gray-500">Design by {product.brand.name}</p>
          )}
          <h1 className="mb-4 text-4xl gothic-title lg:text-5xl product-title">{product.name}</h1>
          <Description product={product} />
          <Details product={product} />
          <ProductShare productUrl={`https://rotandruin.com/product/${slug}`} title={product.name} />
        </div>
        {/* <div className="lg:col-span-2">
          <Warranty product={product} />
          <Suspense fallback={t('loading')}>
            <Reviews productId={product.entityId} />
          </Suspense>
        </div> */}
      </div>

      <Suspense fallback={t('loading')}>
        <RelatedProducts productId={product.entityId} />
      </Suspense>

      <ProductViewed product={product} />
      <div className="mt-2 md:mt-4 mx-auto max-w-6xl container text-center">
        <CustomDesignRequest isOpen={true} />
      </div>
    </>
  );
}

export const runtime = 'edge';
