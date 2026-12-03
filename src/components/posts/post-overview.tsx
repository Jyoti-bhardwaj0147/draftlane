'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { dateKey, overviewPosts, plannedDate } from '@/lib/calendar';
import { loadPosts, POSTS_STORAGE_KEY, POST_PLATFORMS, type Post } from '@/lib/posts';

const panel = 'min-w-0 rounded-3xl border border-gray-200 bg-white p-5 sm:p-7 dark:border-gray-800 dark:bg-dark-primary';
const button = 'inline-flex min-h-11 items-center justify-center rounded-full border border-gray-200 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-white/10';

export default function PostOverview() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [today, setToday] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    function refresh() {
      setToday(dateKey(new Date()));
      try {
        setPosts(loadPosts(window.localStorage));
        setError('');
      } catch {
        setPosts([]);
        setError('Your posts could not be loaded. Browser storage may be unavailable or unreadable. Your saved data has not been changed.');
      } finally { setLoading(false); }
    }
    function onStorage(event: StorageEvent) {
      if (event.key === POSTS_STORAGE_KEY || event.key === null) refresh();
    }
    refresh();
    window.addEventListener('focus', refresh);
    window.addEventListener('storage', onStorage);
    const timer = window.setInterval(refresh, 60000);
    return () => {
      window.removeEventListener('focus', refresh);
      window.removeEventListener('storage', onStorage);
      window.clearInterval(timer);
    };
  }, [retry]);
  const summary = overviewPosts(posts, today);
  return (
    <main className="min-w-0 bg-gray-50 px-4 py-7 sm:px-7 sm:py-10 dark:bg-dark-secondary">
      <div className="mx-auto max-w-6xl space-y-7">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-primary-500">Draftlane workspace</p>
            <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl dark:text-white/90">Your content at a glance</h1>
            <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400">Pick up a draft or see what you have planned next. All counts come from posts saved in this browser.</p>
          </div>
          <Link href="/editor" className="rounded-full bg-primary-500 px-6 py-3 text-sm font-medium text-white hover:bg-primary-600">New post</Link>
        </header>
        <nav aria-label="Workspace shortcuts" className="flex flex-wrap gap-3">
          <Link href="/library" className={button}>Open Library</Link>
          <Link href="/calendar" className={button}>View Calendar</Link>
        </nav>
        {error && <p role="alert" className="rounded-2xl border border-error-500/30 bg-error-50 p-4 text-sm text-error-600 dark:bg-error-500/10 dark:text-red-300">{error}<button type="button" onClick={() => setRetry((value) => value + 1)} className="mt-3 block min-h-11 rounded-full border border-current px-4 py-2 font-medium">Retry loading</button></p>}
        {loading ? <p role="status" className="text-gray-500 dark:text-gray-400">Loading your Overview…</p> : !error && <>
          <dl className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {[['Total posts', summary.total], ['Drafts', summary.drafts], ['Planned posts', summary.planned], ['Planned today', summary.today]].map(([label, count]) => (
              <div key={label} className={panel}>
                <dt className="text-sm text-gray-500 dark:text-gray-400">{label}</dt>
                <dd className="mt-3 text-3xl font-semibold text-gray-800 dark:text-white/90">{count}</dd>
              </div>
            ))}
          </dl>
          <div className="grid items-start gap-6 xl:grid-cols-2">
            {[{ title: 'Recently updated', items: summary.recent, upcoming: false }, { title: 'Coming up', items: summary.upcoming, upcoming: true }].map((section) => (
              <section key={section.title} className={panel}>
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">{section.title}</h2>
                {!section.items.length && <p className="mt-4 text-sm leading-6 text-gray-500 dark:text-gray-400">{section.upcoming ? 'No posts planned from today onward. Set a date in the editor to plan your next post.' : 'Your Library is empty. Create a post to get started.'}</p>}
                <div className="mt-4 space-y-3">
                  {section.items.map((post) => (
                    <Link key={post.id} href={`/editor/${encodeURIComponent(post.id)}`} className="block rounded-2xl border border-gray-200 p-4 hover:border-primary-300 hover:bg-primary-50 dark:border-gray-700 dark:hover:bg-primary-500/10">
                      <p className="text-xs font-medium text-primary-600 dark:text-primary-300">{POST_PLATFORMS[post.platform]} · {post.status === 'planned' ? 'Planned' : 'Draft'}</p>
                      <h3 className="mt-2 wrap-anywhere text-lg font-semibold text-gray-800 dark:text-white/90">{post.title}</h3>
                      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{section.upcoming ? `Planned for ${new Date(`${plannedDate(post.plannedAt)}T12:00:00`).toLocaleDateString()}` : `Updated ${new Date(post.updatedAt).toLocaleDateString()}`}</p>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">Planning does not publish posts. Browser storage is local to this site and device; clearing it removes your saved posts.</p>
        </>}
      </div>
    </main>
  );
}
