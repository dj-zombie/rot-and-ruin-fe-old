'use client';

import { useLocale } from 'next-intl';
import { ComponentPropsWithRef, ComponentRef, forwardRef, useEffect, useReducer } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { cn } from '~/lib/utils';

import { Link as NavLink, useRouter } from '../../i18n/routing';

type NextLinkProps = Omit<ComponentPropsWithRef<typeof NavLink>, 'prefetch'>;

interface PrefetchOptions {
  prefetch?: 'hover' | 'viewport' | 'none';
  prefetchKind?: 'auto' | 'full';
}

type Props = NextLinkProps & PrefetchOptions;

function LinkContent({ children }: { children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait">
      <motion.span
        className="flex h-full w-full"
        initial={{ scale: 1 }}
        whileHover={{
          // scale: 1.02,
          color: '#8a0303',
        }}
        whileTap={{
          scale: 0.98,
        }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 17,
        }}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

function LinkBackground() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="absolute inset-0 bg-red-500/10"
        initial={{ scale: 0 }}
        animate={{ scale: 0 }}
        whileHover={{ scale: 1 }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 17,
        }}
      />
    </AnimatePresence>
  );
}

/**
 * This custom `Link` is based on  Next-Intl's `Link` component
 * https://next-intl-docs.vercel.app/docs/routing/navigation#link
 * which adds automatically prefixes for the href with the current locale as necessary
 * and extends with additional prefetching controls, making navigation
 * prefetching more adaptable to different use cases. By offering `prefetch` and `prefetchKind`
 * props, it grants explicit management over when and how prefetching occurs, defaulting to 'hover' for
 * prefetch behavior and 'auto' for prefetch kind. This approach provides a balance between optimizing
 * page load performance and resource usage. https://nextjs.org/docs/app/api-reference/components/link#prefetch
 */
export const Link = forwardRef<ComponentRef<'a'>, Props>(
  (
    { href, prefetch = 'hover', prefetchKind = 'auto', children, className, locale, ...rest },
    ref,
  ) => {
    const router = useRouter();
    if (!router) {
      throw new Error('Failed to initialize router');
    }
    const [prefetched, setPrefetched] = useReducer((state: boolean) => !state, false);
    const computedPrefetch = computePrefetchProp({ prefetch, prefetchKind });
    const defaultLocale = useLocale();
    const finalLocale = locale || defaultLocale;

    const triggerPrefetch = () => {
      if (prefetched) return;
      setPrefetched(true);
    };

    return (
      <NavLink
        {...rest}
        className={cn(
          'group relative inline-flex items-center justify-center overflow-hidden transition-all duration-300',
          'hover:text-red-500 hover:shadow-lg hover:shadow-red-500/10',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50',
          className,
        )}
        href={href}
        locale={finalLocale}
        onMouseEnter={prefetch === 'hover' ? triggerPrefetch : undefined}
        onTouchStart={prefetch === 'hover' ? triggerPrefetch : undefined}
        prefetch={computedPrefetch}
        ref={ref}
      >
        <LinkContent>{children}</LinkContent>
        <LinkBackground />
      </NavLink>
    );
  },
);

Link.displayName = 'Link';

function computePrefetchProp({ prefetch, prefetchKind }: PrefetchOptions) {
  if (prefetch === 'none') return false;
  if (prefetch === 'viewport') return true;
  return prefetchKind === 'auto';
}
