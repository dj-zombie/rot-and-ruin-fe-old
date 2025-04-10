import { ShoppingCart, User } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { ReactNode, Suspense } from 'react';

// Enhanced Header component for BigCommerce Catalyst compatibility

import { LayoutQuery } from '~/app/[locale]/(default)/query';
import { getSessionCustomerAccessToken } from '~/auth';
import { client } from '~/client';
import { readFragment } from '~/client/graphql';
import { revalidate } from '~/client/revalidate-target';
import { logoTransformer } from '~/data-transformers/logo-transformer';
import { localeLanguageRegionMap } from '~/i18n/routing';

import { Link } from '../link';
import { Button } from '../ui/button';
import { Dropdown } from '../ui/dropdown';
import { Header as ComponentsHeader } from '../ui/header';
import { type Locale } from '../ui/header/locale-switcher';

import { logout } from './_actions/logout';
import { CartLink } from './cart';
import { HeaderFragment } from './fragment';
import { QuickSearch } from './quick-search';

interface Props {
  cart: ReactNode | null;
}

export const Header = async ({ cart }: Props) => {
  const locale = await getLocale();
  const t = await getTranslations('Components.Header');
  const customerAccessToken = await getSessionCustomerAccessToken();

  const { data: response } = await client.fetch({
    document: LayoutQuery,
    fetchOptions: customerAccessToken ? { cache: 'no-store' } : { next: { revalidate } },
  });

  const data = readFragment(HeaderFragment, response).site;

  /**  To prevent the navigation menu from overflowing, we limit the number of categories to 6.
   To show a full list of categories, modify the `slice` method to remove the limit.
   Will require modification of navigation menu styles to accommodate the additional categories.
   */
  const categoryTree = data.categoryTree.slice(0, 8);

  const links = categoryTree.map(({ name, path, children }) => ({
    label: name,
    href: path,
    groups: children.map((firstChild) => ({
      label: firstChild.name,
      href: firstChild.path,
      links: firstChild.children.map((secondChild) => ({
        label: secondChild.name,
        href: secondChild.path,
      })),
    })),
  }));

  return (
    <ComponentsHeader
      account={
        customerAccessToken ? (
          <Dropdown
            items={[
              { href: '/account/orders', label: t('Account.orders') },
              { href: '/account/addresses', label: t('Account.addresses') },
              { href: '/account/settings', label: t('Account.accountSettings') },
              { action: logout, name: t('Account.logout') },
            ]}
            trigger={
              <Button
                aria-label={t('Account.account')}
                className="p-3 text-white hover:bg-transparent hover:text-primary border-none"
                variant="subtle"
              >
                <User>
                  <title>{t('Account.account')}</title>
                </User>
              </Button>
            }
          />
        ) : (
          <Link aria-label={t('Account.login')} className="block p-3" href="/login">
            <User />
          </Link>
        )
      }
      activeLocale={locale as unknown as Locale}
      cart={
        <div role="status" className="flex items-center justify-center">
          <Suspense
            fallback={
              <CartLink>
                <ShoppingCart aria-label={t('MiniCart.cart')} />
              </CartLink>
            }
          >
            {cart ?? <CartLink><ShoppingCart aria-label={t('MiniCart.cart')} /></CartLink>}
          </Suspense>
        </div>
      }
      links={links}
      locales={localeLanguageRegionMap}
      logo={data.settings ? logoTransformer(data.settings) : ''}
      search={<QuickSearch logo={data.settings ? logoTransformer(data.settings) : ''} />}
    />
  );
};

export const HeaderSkeleton = () => (
  <header className="
    w-full fixed top-0 left-0 z-50 px-4 py-3 md:py-3 sm:py-4
    transition-all duration-300 border-b-[#8a0303]/20
    bg-black/95 backdrop-blur-md shadow-xl border-b border-[#8a0303]/80
  ">
    <div className="h-16 w-40 rounded bg-slate-200" />
    <div className="hidden space-x-4 lg:flex">
      <div className="h-6 w-20 rounded bg-slate-200" />
      <div className="h-6 w-20 rounded bg-slate-200" />
      <div className="h-6 w-20 rounded bg-slate-200" />
    </div>
  </header>
);
