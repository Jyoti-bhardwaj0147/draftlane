import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { DM_Sans, Playfair_Display, Geist } from 'next/font/google';
import './globals.css';
import { ToasterProvider } from './providers/toaster';
import { cn } from "@/lib/utils";
import SitePreloader from '@/components/site-preloader';
import BackToTop from '@/components/BackToTop';

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const dmSans = DM_Sans({
  subsets: ['latin'],
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
});

export const metadata: Metadata = {
  icons: { icon: { url: "/images/draft.svg", type: "image/svg+xml", sizes: "any" } },
  title: {
    default: 'Draftlane - Your next great post starts here',
    template: '%s | Draftlane',
  },
  description:
    'Write social captions, organize local drafts, and plan post dates with Draftlane. A portfolio demo with an editor, Library, Calendar, and Overview.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body
        className={`bg-gray-50 dark:bg-dark-secondary min-h-screen flex flex-col ${dmSans.className} ${playfairDisplay.variable}`}
      >
        <ThemeProvider attribute="data-theme" disableTransitionOnChange>
          {/* ToasterProvider must render before the children components */}
          {/* https://github.com/emilkowalski/sonner/issues/168#issuecomment-1773734618 */}
          <SitePreloader />
          <ToasterProvider />

          <div className="isolate flex flex-col flex-1">{children}</div>
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
