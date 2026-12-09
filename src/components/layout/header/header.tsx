'use client';
import { CloseIcon, MenuIcon } from '@/icons/icons';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import DesktopNav from './desktop-nav';
import { PillNavLink } from '@/components/PillNav';
import GitIcon from './gitIcon';
import MainMobileNav from './main-mobile-nav';
import ThemeToggle from './theme-toggle';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function onEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        document.querySelector<HTMLElement>('[aria-controls="mobile-navigation"]')?.focus();
      }
    }
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, [mobileMenuOpen]);

  return (
    <header className="bg-white/80 backdrop-blur-lg dark:bg-dark-primary/80 dark:backdrop-blur-lg border-b dark:border-gray-800 border-gray-100 sticky top-0 z-50 py-2 lg:py-4">
      <div className="px-4 sm:px-6 lg:px-7">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 items-center lg:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center">
            <Link href="/" className="flex min-w-0 items-center gap-1">
            <Image src="/images/draft.svg" alt="" width={35} height={35} className="shrink-0" />

              <span className="text-xl font-display sm:text-2xl font-bold tracking-tight text-gray-800 dark:text-white/90">Draftlane</span>              
            </Link>
          </div>

          <DesktopNav />

          <div className="flex items-center gap-2 justify-self-end sm:gap-4">
            <GitIcon />
            <ThemeToggle />

            <button
              onClick={(e) => {
                e.stopPropagation();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="order-last shrink-0 inline-flex items-center justify-center p-2 rounded-md text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 lg:hidden"
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>

           

            <div className="hidden lg:flex">
              <PillNavLink href="/signin">Sign In</PillNavLink>
            </div>
          </div>
        </div>
      </div>

      <MainMobileNav isOpen={mobileMenuOpen} />
    </header>
  );
}
