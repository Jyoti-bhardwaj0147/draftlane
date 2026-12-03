'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { dateKey, monthDays, plannedDate, postsForDay } from '@/lib/calendar';
import { loadPosts, POSTS_STORAGE_KEY, POST_PLATFORMS, type Post } from '@/lib/posts';

const button = 'inline-flex min-h-11 items-center justify-center rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-white/10';
const panel = 'min-w-0 rounded-3xl border border-gray-200 bg-white p-4 sm:p-6 dark:border-gray-800 dark:bg-dark-primary';

export default function PostCalendar() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selected, setSelected] = useState('');
  const [month, setMonth] = useState<Date | null>(null);
  const [today, setToday] = useState('');
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const now = new Date();
    setToday(dateKey(now));
    setSelected(dateKey(now));
    setMonth(new Date(now.getFullYear(), now.getMonth(), 1, 12));
    function refresh() {
      setToday(dateKey(new Date()));
      try {
        setPosts(loadPosts(window.localStorage));
        setError('');
      } catch {
        setPosts([]);
        setError('Your planned posts could not be loaded. Browser storage may be unavailable or unreadable. Your saved data has not been changed.');
      } finally {
        setLoading(false);
      }
    }
    function onStorage(event: StorageEvent) {
      if (event.key === POSTS_STORAGE_KEY || event.key === null) refresh();
    }
    refresh();
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', refresh);
    };
  }, [retry]);

  function changeMonth(offset: number) {
    if (!month) return;
    const next = new Date(month.getFullYear(), month.getMonth() + offset, 1, 12);
    setMonth(next);
    setSelected(dateKey(next));
  }

  function goToToday() {
    const now = new Date();
    setToday(dateKey(now));
    setSelected(dateKey(now));
    setMonth(new Date(now.getFullYear(), now.getMonth(), 1, 12));
  }

  function moveDay(day: string, key: string) {
    const date = new Date(`${day}T12:00:00`);
    const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -date.getDay(), End: 6 - date.getDay() };
    if (!(key in offsets)) return false;
    date.setDate(date.getDate() + offsets[key]);
    const next = dateKey(date);
    setSelected(next);
    setMonth(new Date(date.getFullYear(), date.getMonth(), 1, 12));
    requestAnimationFrame(() => document.querySelector<HTMLButtonElement>(`[data-calendar-day="${next}"]`)?.focus());
    return true;
  }

  const selectedPosts = postsForDay(posts, selected);
  const monthKey = month ? dateKey(month).slice(0, 7) : '';
  const monthCount = posts.filter((post) => post.status === 'planned' && plannedDate(post.plannedAt).startsWith(`${monthKey}-`)).length;

  return (
    <main className="min-w-0 bg-gray-50 px-4 py-7 sm:px-7 sm:py-10 dark:bg-dark-secondary">
      <div className="mx-auto max-w-6xl space-y-7">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-2 text-sm font-medium text-primary-500">Draftlane workspace</p>
            <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl dark:text-white/90">Your content Calendar</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 dark:text-gray-400">Plan your next posts one day at a time. Set or change a date in the editor. Planned posts are saved locally and are not published automatically.</p>
          </div>
          <Link href="/library" className={button}>Open Library</Link>
        </header>

        {error && <p role="alert" className="rounded-2xl border border-error-500/30 bg-error-50 p-4 text-sm text-error-600 dark:bg-error-500/10 dark:text-red-300">{error}<button type="button" onClick={() => setRetry((value) => value + 1)} className="mt-3 block min-h-11 rounded-full border border-current px-4 py-2 font-medium">Retry loading</button></p>}
        {loading || !month ? <p role="status" className="text-sm text-gray-500 dark:text-gray-400">Loading your Calendar…</p> : (
          <div className="grid min-w-0 items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <section className={panel} aria-label="Monthly calendar">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 aria-live="polite" className="text-xl font-semibold text-gray-800 dark:text-white/90">{month.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h2>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{monthCount} planned {monthCount === 1 ? 'post' : 'posts'}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => changeMonth(-1)} className={button} aria-label="Previous month">‹</button>
                  <button type="button" onClick={goToToday} className={button}>Today</button>
                  <button type="button" onClick={() => changeMonth(1)} className={button} aria-label="Next month">›</button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center sm:gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <span key={day} className="pb-2 text-[10px] font-medium text-gray-500 sm:text-xs dark:text-gray-400">{day}</span>)}
                {monthDays(month.getFullYear(), month.getMonth()).map((day, index) => {
                  if (!day) return <span key={`empty-${index}`} aria-hidden="true" />;
                  const count = postsForDay(posts, day).length;
                  return (
                    <button key={day} type="button" data-calendar-day={day} tabIndex={selected === day ? 0 : -1} onKeyDown={(event) => { if (moveDay(day, event.key)) event.preventDefault(); }} onClick={() => setSelected(day)} aria-pressed={selected === day} aria-current={today === day ? 'date' : undefined}
                      aria-label={`${new Date(`${day}T12:00:00`).toLocaleDateString(undefined, { dateStyle: 'full' })}, ${count} planned posts`}
                      className={`flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-xl border px-0.5 py-2 text-sm transition-colors duration-200 sm:min-h-20 ${selected === day ? 'border-primary-500 bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300' : 'border-transparent text-gray-700 hover:border-gray-200 hover:bg-gray-50 dark:text-gray-300 dark:hover:border-gray-700 dark:hover:bg-white/5'} ${today === day ? 'font-bold underline underline-offset-4' : ''}`}>
                      <span>{Number(day.slice(-2))}</span>
                      <span aria-hidden="true" className="h-4 text-[10px] font-medium text-primary-600 dark:text-primary-300">{count ? `${count} •` : ''}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className={panel} aria-labelledby="selected-day-title">
              <h2 id="selected-day-title" className="text-xl font-semibold text-gray-800 dark:text-white/90">{new Date(`${selected}T12:00:00`).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</h2>
              <p role="status" className="mt-2 text-sm text-gray-500 dark:text-gray-400">{selectedPosts.length} planned {selectedPosts.length === 1 ? 'post' : 'posts'}</p>
              {!error && selectedPosts.length === 0 && <p className="mt-5 text-sm leading-6 text-gray-500 dark:text-gray-400">No posts planned for this day. Open a post in the Library and set its planned date.</p>}
              <div className="mt-5 space-y-4">
                {selectedPosts.map((post) => (
                  <Link key={post.id} href={`/editor/${encodeURIComponent(post.id)}`} className="block min-w-0 rounded-2xl border border-gray-200 p-4 hover:border-primary-300 hover:bg-primary-50 dark:border-gray-700 dark:hover:bg-primary-500/10">
                    <span className="text-xs font-medium text-primary-600 dark:text-primary-300">{POST_PLATFORMS[post.platform]} · Planned</span>
                    <h3 className="mt-2 wrap-anywhere text-lg font-semibold text-gray-800 dark:text-white/90">{post.title}</h3>
                    <p className="mt-2 line-clamp-3 wrap-anywhere text-sm leading-6 text-gray-500 dark:text-gray-400">{post.caption}</p>
                    <span className="mt-3 block text-sm font-medium text-primary-600 dark:text-primary-300">Edit post and date</span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
