'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useId } from 'react';

type NavIconName = 'overview' | 'calendar' | 'library' | 'editor' | 'writing';

function NavIcon({ name }: { name: NavIconName }) {
  const gradientId = useId();
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke={`url(#${gradientId})`} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--color-blue)" />
          <stop offset="100%" stopColor="var(--color-pink)" />
        </linearGradient>
      </defs>
      {name === 'overview' && <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
        <path d="M3.5 9h17M9 9v11.5" />
        <path d="M12 16v-2m3 2v-4m3 4v-6" className="origin-bottom transition-transform duration-300 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0" />
      </>}
      {name === 'calendar' && <>
        <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
        <path d="M7.5 3v4M16.5 3v4M3.5 10h17" />
        <path d="m9 15 2 2 4-4" className="transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
      </>}
      {name === 'library' && <>
        <path d="M4 5.5h4v14H4zM10 4h4v15.5h-4zM16 7h4v12.5h-4zM3 20h18" />
        <path d="M11 7h2M17 10h2" className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0" />
      </>}
      {name === 'editor' && <>
        <path d="M12 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-6" />
        <path d="m9 15 1-.2 9.5-9.5a1.8 1.8 0 0 0-2.5-2.5L7.5 12.3 7 16z" className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
      </>}
      {name === 'writing' && <>
        <path d="M4 6.5h11a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H9l-4 2v-3a4 4 0 0 1-2-3.5v-4.5a4 4 0 0 1 1-2.6" />
        <path d="m12 7 .7-2.3L15 4l-2.3-.7L12 1l-.7 2.3L8 4l3.3.7zM17 8l.4-1.4L19 6l-1.6-.5L17 4l-.4 1.5L15 6l1.6.6z" className="origin-center transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
      </>}
    </svg>
  );
}

const navItems = [
  {
    href: '/overview',
    label: 'Overview',
    icon: <NavIcon name="overview" />,
  },
  {
    href: '/calendar',
    label: 'Calendar',
    icon: <NavIcon name="calendar" />,
  },
  {
    href: '/library',
    label: 'Library',
    icon: <NavIcon name="library" />,
  },
  {
    href: '/editor',
    label: 'Post editor',
    icon: <NavIcon name="editor" />,
  },
  {
    href: '/text-generator',
    label: 'AI writing',
    icon: <NavIcon name="writing" />,
  },
];

export default function GeneratorSidebarNav() {
  const pathname = usePathname();

  return (
    <div className="px-5 py-6">
      <h2 className="text-xs font-medium text-gray-400 dark:text-gray-400 capitalize tracking-wider">
        Draftlane
      </h2>
      <nav className="mt-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname.includes(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'group relative flex gap-1.5 items-center h-11 px-2 py-3 text-sm font-medium rounded-full transition',
                isActive
                  ? 'bg-gray-100 dark:bg-white/5 dark:text-white/90 text-gray-800'
                  : 'dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white/90 text-gray-500 hover:bg-gray-100 hover:text-gray-800'
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
