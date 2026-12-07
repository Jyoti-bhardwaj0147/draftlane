'use client';

import type { LucideIcon } from 'lucide-react';
import { Fragment, useId, useState } from 'react';

import { SquarePen, Library, CalendarDays, LayoutDashboard } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// Define the tab type
interface Tab {
  id: string;
  label: string;
  icon: LucideIcon;
  lightImage: string;
  darkImage: string;
  title: string;
  description: string;
}

export default function AIToolsTabs() {
  const [activeTab, setActiveTab] = useState('text');

  const gradientId = useId();
  // Tab data
  const tabs: Tab[] = [
    { id: 'text', label: 'Post editor', icon: SquarePen, lightImage: '/images/app/editor.png', darkImage: '/images/app/editor-dark.png', title: 'Write, preview, and save', description: 'Choose a platform, write your caption, and save a draft. Add a planned date when you are ready.' },
    { id: 'library', label: 'Library', icon: Library, lightImage: '/images/app/library.png', darkImage: '/images/app/library-dark.png', title: 'Find your next draft', description: 'Search and filter your saved posts. Edit, duplicate, or delete them from one place.' },
    { id: 'calendar', label: 'Calendar', icon: CalendarDays, lightImage: '/images/app/calendar.png', darkImage: '/images/app/calendar-dark.png', title: 'Give your ideas a date', description: 'Browse planned posts by month and day. Open a post to change or clear its planned date.' },
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, lightImage: '/images/app/overview.png', darkImage: '/images/app/overview-dark.png', title: 'Know where to pick up', description: 'See counts from your saved posts, recent edits, and the next five planned posts.' },
  ];

  // Find the active tab
  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <section className="py-14 md:py-28 dark:bg-dark-primary">
      <div className="wrapper">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h2 className="mb-3 font-bold text-center text-gray-800 dark:text-white/90 text-3xl md:text-title-lg">
            From first draft to planned post.
          </h2>
          <p className="max-w-2xl mx-auto leading-6 text-gray-500 dark:text-gray-400">
            Explore the working editor, Library, Calendar, and Overview.
            These app screenshots use sample posts.
          </p>
        </div>

        <div className="max-w-[1008px] mx-auto">
          <div>
            {/* Tab Navigation */}
            <div className="overflow-x-auto custom-scrollbar mx-auto max-w-fit relative">
              <div className="flex items-center justify-center gap-2 min-w-max rounded-full bg-gray-100 dark:bg-white/5 px-2 py-1 h-15">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    aria-pressed={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex shrink-0 items-center justify-center h-10 gap-2 px-4 py-2 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none rounded-full ${
                      activeTab === tab.id
                        ? 'bg-white dark:text-white/90 dark:bg-white/10 text-gray-800'
                        : 'text-gray-500 dark:text-gray-400 bg-transparent'
                    }`}
                  >
                    <tab.icon
                      className="size-5 shrink-0"
                      stroke={`url(#${gradientId}-${tab.id})`}
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id={`${gradientId}-${tab.id}`} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#4E6EFF" />
                          <stop offset="100%" stopColor="#FF58D5" />
                        </linearGradient>
                      </defs>
                    </tab.icon>
                    <span className="truncate">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}

            <div className="p-3 sm:p-6 tab-img-bg overflow-hidden rounded-4xl mt-8">
              <div className="p-3 tab-img-overlay">
                {tabs.map((tab) => (
                  <Fragment key={tab.id}>
                    <Image
                      src={tab.lightImage || '/placeholder.svg'}
                      alt={tab.label}
                      width={1440}
                      height={1000}
                      className={cn(
                        'w-full rounded-2xl block dark:hidden',
                        currentTab.id !== tab.id && 'hidden!'
                      )}
                      quality={90}
                      priority
                    />

                    <Image
                      src={tab.darkImage || '/placeholder.svg'}
                      alt={tab.label}
                      width={1440}
                      height={1000}
                      className={cn(
                        'w-full rounded-2xl hidden dark:block',
                        currentTab.id !== tab.id && 'hidden!'
                      )}
                      quality={90}
                      priority
                    />
                  </Fragment>
                ))}
              </div>
            </div>

            {/* Bottom Section */}
            <div className="mt-6 text-center">
              <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white/90">
                {currentTab.title}
              </h2>
              <p className="max-w-xl mx-auto mb-6 text-sm text-gray-500 dark:text-gray-400">
                {currentTab.description}
              </p>
              <Link href="/signin" className="inline-flex px-6 py-3 text-sm font-medium text-white transition-colors rounded-full gradient-btn transition ">
                Sign in to start a draft
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
