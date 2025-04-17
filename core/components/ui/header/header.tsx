'use client';

import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu';
import { ChevronDown } from 'lucide-react';
import { ComponentPropsWithoutRef, ReactNode, useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

import { Image } from '~/components/image';
import { Link as CustomLink } from '~/components/link';
import { cn } from '~/lib/utils';

import { type Locale, LocaleSwitcher } from './locale-switcher';
import { MobileNav } from './mobile-nav';

interface Link {
  label: string;
  href: string;
}

interface Group {
  label: string;
  href: string;
  links?: Link[];
}

interface Image {
  src: string;
  altText: string;
}

interface Links {
  label: string;
  href: string;
  groups?: Group[];
}

interface Props extends ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root> {
  account?: ReactNode;
  activeLocale?: string;
  locales: Locale[];
  cart?: ReactNode;
  links: Links[];
  locale?: ReactNode;
  logo?: string | Image;
  search?: ReactNode;
}

const Header = ({
  account,
  activeLocale,
  cart,
  className,
  links,
  locales,
  logo,
  search,
}: Props) => {
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const pathname = usePathname();
  const isHomePage = pathname === '/' || pathname === '/home';

  useEffect(() => {
    // Initialize visibility - hidden on home page, visible elsewhere
    setVisible(!isHomePage);

    // Reset scroll position tracking
    lastScrollY.current = window.scrollY;

    // Force check scroll position with the new page
    handleScroll();
  }, [pathname, isHomePage]);

  // Set up scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          if (isHomePage) {
            // On home page: show header once scrolled past threshold
            const scrollThreshold = 100;
            setVisible(currentScrollY > scrollThreshold);
          } else {
            // On other pages: hide when scrolling down, show when scrolling up
            if (currentScrollY < 10) {
              // Always show at the top of the page
              setVisible(true);
            } else if (currentScrollY > lastScrollY.current) {
              // Scrolling down - hide the header
              setVisible(false);
            } else if (currentScrollY < lastScrollY.current) {
              // Scrolling up - show the header
              setVisible(true);
            }
          }

          lastScrollY.current = currentScrollY;
          ticking.current = false;
        });

        ticking.current = true;
      }
    };

    // Add scroll listener
    window.addEventListener('scroll', handleScroll);

    // Initial check
    handleScroll();

    // Clean up
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]); // Re-run when isHomePage changes

  const handleScroll = () => {
    if (!ticking.current) {
      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;

        if (isHomePage) {
          // On home page: show header once scrolled past threshold
          const scrollThreshold = 100;
          setVisible(currentScrollY > scrollThreshold);
        } else {
          // On other pages: hide when scrolling down, show when scrolling up
          if (currentScrollY < 10) {
            // Always show at the top of the page
            setVisible(true);
          } else if (currentScrollY > lastScrollY.current) {
            // Scrolling down - hide the header
            setVisible(false);
          } else if (currentScrollY < lastScrollY.current) {
            // Scrolling up - show the header
            setVisible(true);
          }
        }

        lastScrollY.current = currentScrollY;
        ticking.current = false;
      });

      ticking.current = true;
    }
  };

  return (
    <div className={cn('relative', className)}>
      {/* <header className="flex h-[92px] items-center justify-between gap-1 overflow-y-visible bg-black/95 px-4 2xl:container sm:px-10 lg:gap-8 lg:px-12 2xl:mx-auto 2xl:px-0"> */}
      {/* <header className="shadow-lg flex w-full h-[60px] fixed top-0 left-0 z-50 items-center justify-between
      gap-1 overflow-y-visible bg-black/95 px-4 sm:px-10 lg:gap-8 lg:px-12 2xl:mx-auto 2xl:px-8 border-b border-primary"> */}
      <header
        className={cn(
          'fixed left-0 top-0 z-50 flex h-[60px] w-full items-center justify-between shadow-lg',
          'gap-1 overflow-y-visible border-b border-primary bg-black/95 px-4 sm:px-10 lg:gap-8 lg:px-12 2xl:mx-auto 2xl:px-8',
          'transition-all duration-300',
          visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0',
        )}
      >
        <CustomLink className="overflow-hidden text-ellipsis py-3 hover:no-underline" href="/">
          {typeof logo === 'object' ? (
            <Image
              alt={logo.altText}
              className="max-h-16 object-contain"
              height={32}
              priority
              src={logo.src}
              width={155}
            />
          ) : (
            // <span className="truncate text-2xl font-black">{logo}</span>
            <h1 className="gothic-title flex items-center text-3xl tracking-wider text-[#8a0303] transition-colors duration-300 hover:text-red-500">
              <span>R</span>
              <span
                className="rotate-360 relative mx-1 flex origin-center transform items-center justify-center"
                style={{ display: 'inline-block' }}
              >
                <svg
                  width="18"
                  height="24"
                  viewBox="0 0 18 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 2H11V16H16V20H11V24H7V20H2V16H7V2Z" />
                </svg>
              </span>
              <span className="scale-x-[-1] transform">R</span>
            </h1>
          )}
        </CustomLink>

        <NavigationMenuPrimitive.Root className="hidden lg:block">
          <NavigationMenuPrimitive.List className="flex items-center gap-2 lg:gap-4">
            {links.map((link) =>
              link.groups && link.groups.length > 0 ? (
                <NavigationMenuPrimitive.Item key={link.href}>
                  <NavigationMenuPrimitive.Trigger className="group/button focus-visible:ring-primary/20 flex items-center font-normal hover:text-primary hover:no-underline focus-visible:outline-none focus-visible:ring-4">
                    <CustomLink className="p-3 font-normal" href={link.href}>
                      {link.label}
                    </CustomLink>
                    <ChevronDown
                      aria-hidden="true"
                      className="cursor-pointer transition duration-200 group-data-[state=open]/button:-rotate-180"
                    />
                  </NavigationMenuPrimitive.Trigger>
                  <NavigationMenuPrimitive.Content className="flex gap-20 2xl:container data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 sm:px-10 lg:px-12 2xl:mx-auto 2xl:px-0">
                    {link.groups.map((group) => (
                      <ul className="flex flex-col" key={group.href}>
                        <li>
                          <NavigationMenuPrimitive.Link asChild>
                            <CustomLink className="block p-3 font-normal" href={group.href}>
                              {group.label}
                            </CustomLink>
                          </NavigationMenuPrimitive.Link>
                        </li>
                        {group.links &&
                          group.links.length > 0 &&
                          group.links.map((nestedLink) => (
                            <li key={nestedLink.href}>
                              <NavigationMenuPrimitive.Link asChild>
                                <CustomLink className="block p-3" href={nestedLink.href}>
                                  {nestedLink.label}
                                </CustomLink>
                              </NavigationMenuPrimitive.Link>
                            </li>
                          ))}
                      </ul>
                    ))}
                  </NavigationMenuPrimitive.Content>
                </NavigationMenuPrimitive.Item>
              ) : (
                <NavigationMenuPrimitive.Item key={link.href}>
                  <NavigationMenuPrimitive.Link asChild>
                    <CustomLink className="p-3 font-normal" href={link.href}>
                      {link.label}
                    </CustomLink>
                  </NavigationMenuPrimitive.Link>
                </NavigationMenuPrimitive.Item>
              ),
            )}
          </NavigationMenuPrimitive.List>

          <NavigationMenuPrimitive.Viewport className="gradient absolute start-0 top-full z-50 w-full border bg-black/80 pb-6 pt-6 shadow-xl backdrop-blur-md duration-200 animate-in slide-in-from-top-5" />
        </NavigationMenuPrimitive.Root>

        {/* <div className="flex items-center gap-2 lg:gap-4"> */}
        <div className="flex items-center gap-2 lg:gap-2">
          {search}
          {/* <nav className="flex gap-2 lg:gap-4"> */}
          <nav className="flex items-center">
            {account}
            {cart}
          </nav>

          {activeLocale && locales.length > 0 ? (
            <LocaleSwitcher activeLocale={activeLocale} locales={locales} />
          ) : null}

          <MobileNav links={links} logo={logo} />
        </div>
      </header>
    </div>
  );
};

Header.displayName = 'Header';

export { Header, type Links };
