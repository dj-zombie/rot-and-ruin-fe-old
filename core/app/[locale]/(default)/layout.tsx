import { setRequestLocale } from 'next-intl/server';
import { PropsWithChildren, Suspense } from 'react';

import { Footer } from '~/components/footer/footer';
import { Header, HeaderSkeleton } from '~/components/header';
import { Cart } from '~/components/header/cart';

interface Props extends PropsWithChildren {
  params: Promise<{ locale: string }>;
}

export default async function DefaultLayout({ params, children }: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  return (
    <div className="min-h-screen w-full relative bg-background">
      <Suspense fallback={<HeaderSkeleton />}>
        <Header cart={<Cart />} />
      </Suspense>

      {/* <main className="flex-1 px-4 2xl:container sm:px-10 lg:px-12 2xl:mx-auto 2xl:px-0 pt-20 md:pt-30 overflow-hidden"> */}
      {/* <main className="flex-1 px-4 3xl:container sm:px-10 lg:px-12 2xl:mx-auto 3xl:px-0 overflow-hidden"> */}
      <main className="flex-1 2xl:container 2xl:mx-auto overflow-hidden">
        {children}
      </main>

      <Suspense>
        <Footer />
      </Suspense>
    </div>
  );
}
