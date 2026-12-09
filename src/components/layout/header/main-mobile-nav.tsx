'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { PillNavLink } from '@/components/PillNav';
import { ChevronDownIcon } from '@/icons/icons';
import { cn } from '@/lib/utils';
import { navItems } from './nav-items';

const rowClass = 'flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl px-4 py-2 text-start text-base font-medium text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-primary-500 dark:text-gray-200 dark:hover:bg-white/10 motion-reduce:transition-none';
const activeClass = 'bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200';

export default function MainMobileNav({ isOpen }: { isOpen: boolean }) {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState('');

  return (
    <nav
      id="mobile-navigation"
      aria-label="Mobile navigation"
      inert={!isOpen}
      aria-hidden={!isOpen}
      className={cn(
        'absolute inset-x-4 top-full mt-2 max-h-[calc(100dvh-100%-1rem)] overflow-y-auto overscroll-contain rounded-3xl border border-gray-200 bg-white p-2 shadow-xl transition-[opacity,transform,visibility] duration-200 ease-out sm:left-auto sm:right-6 sm:w-80 lg:hidden dark:border-white/10 dark:bg-dark-primary motion-reduce:transition-none',
        isOpen ? 'visible translate-y-0 opacity-100' : 'invisible pointer-events-none -translate-y-2 opacity-0'
      )}
    >
      <ul className="space-y-1">
        {navItems.map((item) => {
          if (item.type === 'link') {
            const current = pathname === item.href;
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={current ? 'page' : undefined} className={cn(rowClass, current && activeClass)}>
                  {item.label}
                  {current && <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-primary-500" />}
                </Link>
              </li>
            );
          }

          const expanded = activeDropdown === item.label;
          return (
            <li key={item.label}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setActiveDropdown(expanded ? '' : item.label)}
                className={cn(rowClass, item.items.some((child) => pathname === child.href) && activeClass)}
              >
                {item.label}
                <span aria-hidden="true" className={cn('size-4 transition-transform motion-reduce:transition-none', expanded && 'rotate-180')}>
                  <ChevronDownIcon />
                </span>
              </button>
              {expanded && (
                <ul className="ms-4 border-s border-gray-200 ps-2 dark:border-white/10">
                  {item.items.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} aria-current={pathname === child.href ? 'page' : undefined} className={cn(rowClass, 'text-sm', pathname === child.href && activeClass)}>
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-2 flex justify-end border-t border-gray-200 px-2 pt-3 pb-1 dark:border-white/10">
        <PillNavLink href="/signin" size="lg">Sign In</PillNavLink>
      </div>
    </nav>
  );
}
