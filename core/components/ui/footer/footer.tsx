import { useTranslations } from 'next-intl';
import { Fragment, ReactNode } from 'react';

import { Image } from '~/components/image';
import { Link as CustomLink } from '~/components/link';
import { cn } from '~/lib/utils';
import Logo from './logo.png';

import { Locale } from './locale';
import { Link } from '@radix-ui/react-navigation-menu';

interface Image {
  altText: string;
  src: string;
}

interface Link {
  href: string;
  label: string;
}

interface Section {
  title?: string;
  links: Link[];
}

interface SocialMediaLink {
  href: string;
  icon: ReactNode;
}

interface ContactInformation {
  address?: string;
  phone?: string;
}

interface Props {
  className?: string;
  contactInformation?: ContactInformation;
  copyright?: string;
  logo?: string | Image;
  paymentIcons?: ReactNode[];
  sections: Section[];
  socialMediaLinks?: SocialMediaLink[];
}

const Footer = ({
  className,
  contactInformation,
  copyright,
  logo,
  paymentIcons,
  sections,
  socialMediaLinks,
  ...props
}: Props) => {
  const t = useTranslations('Components.Footer');

  sections[2]?.links?.push({
    href: '/blog',
    label: 'Blog',
  });
  sections[2]?.links?.push({
    href: '/about',
    label: 'About Us',
  });
  sections[2]?.links?.push({
    href: '/policies',
    label: 'Policies',
  });
  sections[2]?.links?.push({
    href: '/contact',
    label: 'Contact Us',
  });

  return (
    // <footer className={cn('2xl:container 2xl:mx-auto', className)} {...props}>
    <footer className={cn('', className)} {...props}>
      <section className="flex flex-col gap-8 border-t border-gray-200 bg-black/60 px-4 py-10 sm:px-10 md:flex-row lg:gap-4 lg:px-12 2xl:px-0">
        <nav className="grid flex-auto auto-cols-fr gap-8 sm:grid-flow-col">
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="gothic-title mb-4 text-3xl">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <CustomLink href={link.href}>{link.label}</CustomLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="flex flex-col gap-4 pl-0 md:order-first md:grow md:pl-8">
          <CustomLink href="/" className="hover:shadow-none">
            <Image
              alt="Rot and Ruin Logo - navigate home"
              className="cursor-pointer object-contain"
              height={200}
              priority
              src={Logo}
              width={200}
            />
          </CustomLink>
          {/* {Boolean(logo) && (
            <h3 className="gothic-title font-normal">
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
                <span className="truncate text-2xl font-black">{logo}</span>
              )}
            </h3>
          )} */}
          {/* {Boolean(contactInformation) && (
            <>
              <address className="not-italic">
                {contactInformation?.address?.split('\n').map((line) => (
                  <Fragment key={line}>
                    {line}
                    <br />
                  </Fragment>
                ))}
              </address>
              {Boolean(contactInformation?.phone) && (
                <a
                  className="hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
                  href={`tel:${contactInformation?.phone}`}
                >
                  <p>{contactInformation?.phone}</p>
                </a>
              )}
            </>
          )} */}
          {Boolean(socialMediaLinks) && (
            <nav aria-label={t('socialMediaLinks')} className="block">
              <ul className="flex gap-6">
                {socialMediaLinks?.map((link, index) => (
                  <li key={index}>
                    <CustomLink className="inline-block" href={link.href} target="_blank">
                      {link.icon}
                    </CustomLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>
      <section className="flex flex-col gap-10 border-t border-gray-200 px-4 py-8 sm:gap-8 sm:px-10 sm:py-6 lg:hidden lg:px-12">
        <Locale />

        <div className="flex w-full flex-col justify-between gap-10 sm:flex-row sm:gap-8">
          <div className="flex gap-6">{paymentIcons}</div>
          <p className="text-gray-500 sm:order-first">{copyright}</p>
        </div>
      </section>

      <section className="hidden justify-between gap-8 border-t border-gray-200 px-4 py-6 sm:px-10 lg:flex lg:px-12">
        <p className="text-gray-500 sm:order-first">{copyright}</p>
        <div className="flex gap-8">
          <Locale />
          <div className="flex gap-6">{paymentIcons}</div>
        </div>
      </section>
    </footer>
  );
};

Footer.displayName = 'Footer';

export { Footer };
