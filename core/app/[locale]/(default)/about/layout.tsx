import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Dark Vision - Rot and Ruin',
  description: 'The cursed tale behind Rot and Ruin - Born from the shadows in 2019, embracing darkness through macabre and gothic aesthetics.',
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
