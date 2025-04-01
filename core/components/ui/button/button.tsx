import { Slot } from '@radix-ui/react-slot';
import { Loader2 as Spinner } from 'lucide-react';
import { ComponentPropsWithRef, ComponentRef, forwardRef } from 'react';

import { cn } from '~/lib/utils';

// Enhanced button component for BigCommerce Catalyst compatibility

interface Props extends ComponentPropsWithRef<'button'> {
  asChild?: boolean;
  loading?: boolean;
  loadingText?: string;
  variant?: 'primary' | 'secondary' | 'subtle';
}

const Button = forwardRef<ComponentRef<'button'>, Props>(
  (
    {
      asChild = false,
      children,
      className,
      variant = 'primary',
      loading,
      loadingText,
      disabled,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';

    return (
      <Comp
        className={cn(
          // 'relative flex w-full items-center justify-center border-2 border-[#8a0303] px-[30px] py-2.5 text-base font-semibold leading-6 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#8a0303] disabled:border-gray-400',
          'relative flex w-full items-center justify-center border-2 border-[#8a0303] px-[20px] py-2.5 text-[#F1F1F1] leading-6 focus-visible:outline-none disabled:border-gray-400',
          variant === 'primary' &&
            // 'bg-[#8a0303] text-white hover:border-[#8a0303] hover:bg-[#8a0303] disabled:bg-gray-400 disabled:hover:border-gray-400 disabled:hover:bg-gray-400',
            'bg-[#8a0303] text-white rounded-sm text-sm uppercase tracking-wider',
          variant === 'secondary' &&
            'bg-transparent text-primary hover:border-[#8a0303] hover:bg-[#8a0303] hover:bg-opacity-10 hover:text-white disabled:text-gray-400 disabled:hover:border-gray-400 disabled:hover:bg-transparent disabled:hover:text-gray-400',
          variant === 'subtle' &&
            // 'border-none bg-transparent text-primary hover:bg-[#8a0303] hover:bg-opacity-10 hover:text-secondary disabled:text-gray-400 disabled:hover:bg-transparent disabled:hover:text-gray-400',
            // 'bg-black/50 text-white px-8 py-3 rounded-sm text-lg uppercase tracking-wider border border-[#8a0303]',
            'bg-black/50 text-white px-8 py-3 rounded-sm text-lg uppercase tracking-wider',
          className,
        )}
        disabled={disabled || loading}
        ref={ref}
        {...props}
      >
        {loading ? (
          <>
            <span className="absolute z-10 flex h-full w-full items-center justify-center">
              <Spinner aria-hidden="true" className="animate-spin" />
              <span className="sr-only">{loadingText}</span>
            </span>
            <span className="invisible flex items-center">{children}</span>
          </>
        ) : (
          children
        )}
      </Comp>
    );
  },
);

Button.displayName = 'Button';

export { Button };
