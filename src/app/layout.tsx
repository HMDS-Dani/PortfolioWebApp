import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import '../styles/hero.css';
import '../styles/crystal-home.css';
import { getProfile } from '@/lib/firebase/services';
import ExtensionAttrGuard from '@/components/ui/ExtensionAttrGuard';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();

  return {
    title: {
      default: profile?.name ?? 'Portfolio',
      template: `%s | ${profile?.name ?? 'Portfolio'}`,
    },
    description: profile?.bio ?? 'Personal portfolio website',
    keywords: ['portfolio', 'developer', profile?.title ?? ''],
    authors: [{ name: profile?.name }],
    openGraph: {
      type: 'website',
      title: profile?.name ?? 'Portfolio',
      description: profile?.bio ?? '',
      images:
        profile?.profileImageUrl?.startsWith('http') ? [profile.profileImageUrl] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: profile?.name ?? 'Portfolio',
      description: profile?.bio ?? '',
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`} suppressHydrationWarning>
        <ExtensionAttrGuard />
        {children}
      </body>
    </html>
  );
}
