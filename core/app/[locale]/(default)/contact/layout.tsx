import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Policies',
  description: 'Policies, Shipping, Returns, Terms of Service, and Refunds - Our binding terms',
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
