'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Input } from '@/components/ui/inputs';
import { Label } from '@/components/ui/label';
import DeletePostDialog from './delete-post-dialog';
import { plannedDate } from '@/lib/calendar';
import { deletePost, duplicatePost, filterPosts, loadPosts, POSTS_STORAGE_KEY, POST_PLATFORMS, type Post, type PostPlatform } from '@/lib/posts';

const control = 'h-12 w-full rounded-full border border-gray-300 bg-white px-5 text-sm text-gray-800 dark:border-gray-700 dark:bg-dark-primary dark:text-white/90';
const button = 'inline-flex min-h-11 items-center justify-center rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-white/10';

export default function PostLibrary() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [pendingDelete, setPendingDelete] = useState<Post | null>(null);
  const [deleteError, setDeleteError] = useState('');
  const [search, setSearch] = useState('');
  const [platform, setPlatform] = useState<PostPlatform | 'all'>('all');
  const [status, setStatus] = useState<Post['status'] | 'all'>('all');

  useEffect(() => {
    function refresh() {
      try {
        setPosts(loadPosts(window.localStorage));
        setError('');
      } catch {
        setPosts([]);
        setError('Your Library could not be loaded. Browser storage may be unavailable or contain unreadable data. Your saved data has not been replaced.');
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

  function handleAction(post: Post, action: 'duplicate' | 'delete') {
    try {
      setPosts(action === 'delete' ? deletePost(window.localStorage, post.id) : duplicatePost(window.localStorage, post.id));
      setError('');
      toast.success(action === 'delete' ? 'Post deleted' : 'Post duplicated');
      if (action === 'delete') setPendingDelete(null);
    } catch {
      const message = 'This change could not be saved. Browser storage may be unavailable, or the post may no longer exist. Refresh and try again.';
      if (action === 'delete') setDeleteError(message);
      else setError(message);
    }
  }

  const visiblePosts = filterPosts(posts, search, platform, status);
  const hasFilters = !!search || platform !== 'all' || status !== 'all';

  return (
    <main className="min-w-0 bg-gray-50 px-4 py-7 sm:px-7 sm:py-10 dark:bg-dark-secondary">
      <div className="mx-auto max-w-6xl space-y-7">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-2 text-sm font-medium text-primary-500">Draftlane workspace</p>
            <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl dark:text-white/90">Your content Library</h1>
            <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400">Find an idea, refine a draft, or make a copy for your next post. Posts stay in this browser.</p>
          </div>
          <Link href="/editor" className="inline-flex min-h-11 items-center rounded-full bg-primary-500 px-6 py-3 text-sm font-medium text-white hover:bg-primary-600">New post</Link>
        </header>

        <section aria-label="Filter posts" className="rounded-3xl border border-gray-200 bg-white p-5 sm:p-7 dark:border-gray-800 dark:bg-dark-primary">
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr]">
            <div className="min-w-0 sm:col-span-2 xl:col-span-1">
              <Label htmlFor="library-search">Search posts</Label>
              <Input id="library-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search titles and captions" />
            </div>
            <div className="min-w-0">
              <Label htmlFor="library-platform">Platform</Label>
              <select id="library-platform" className={control} value={platform} onChange={(event) => setPlatform(event.target.value as PostPlatform | 'all')}>
                <option value="all">All platforms</option>
                {Object.entries(POST_PLATFORMS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </div>
            <div className="min-w-0">
              <Label htmlFor="library-status">Status</Label>
              <select id="library-status" className={control} value={status} onChange={(event) => setStatus(event.target.value as Post['status'] | 'all')}>
                <option value="all">All statuses</option><option value="draft">Draft</option><option value="planned">Planned</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-sm text-gray-500 dark:text-gray-400">{loading ? 'Loading posts…' : `${visiblePosts.length} of ${posts.length} posts · Most recently updated first`}</p>
            {hasFilters && <button type="button" className={button} onClick={() => { setSearch(''); setPlatform('all'); setStatus('all'); }}>Clear filters</button>}
          </div>
        </section>

        {error && <p role="alert" className="rounded-2xl border border-error-500/30 bg-error-50 p-4 text-sm text-error-600 dark:bg-error-500/10 dark:text-red-300">{error}<button type="button" onClick={() => setRetry((value) => value + 1)} className="mt-3 block min-h-11 rounded-full border border-current px-4 py-2 font-medium">Retry loading</button></p>}

        {!loading && !error && visiblePosts.length === 0 && (
          <div className="rounded-3xl border border-gray-200 bg-white p-7 text-center dark:border-gray-800 dark:bg-dark-primary">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">{posts.length ? 'No matching posts' : 'Your Library is ready for its first post'}</h2>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{posts.length ? 'Try a different search or clear your filters.' : 'Choose New post to start writing. Your saved drafts will appear here.'}</p>
          </div>
        )}

        <section aria-label="Saved posts" aria-busy={loading} className="grid min-w-0 gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {visiblePosts.map((post) => (
            <article key={post.id} className="flex min-w-0 flex-col rounded-3xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-dark-primary">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium">
                <span className="rounded-full bg-primary-50 px-3 py-1 text-primary-600 dark:bg-primary-500/10 dark:text-primary-300">{POST_PLATFORMS[post.platform]}</span>
                <span className="text-gray-500 dark:text-gray-400">{post.status === 'planned' ? 'Planned' : 'Draft'}</span>
              </div>
              <h2 className="wrap-anywhere text-xl font-semibold text-gray-800 dark:text-white/90">{post.title}</h2>
              <p className="mt-3 line-clamp-4 whitespace-pre-wrap wrap-anywhere text-sm leading-6 text-gray-500 dark:text-gray-400">{post.caption}</p>
              <div className="mt-auto pt-5">
                {post.status === 'planned' && post.plannedAt && <p className="mb-2 text-xs text-primary-600 dark:text-primary-300">Planned for <time dateTime={plannedDate(post.plannedAt)}>{new Date(`${plannedDate(post.plannedAt)}T12:00:00`).toLocaleDateString()}</time></p>}
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">Updated <time dateTime={post.updatedAt}>{new Date(post.updatedAt).toLocaleDateString()}</time></p>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/editor/${encodeURIComponent(post.id)}`} aria-label={`Edit ${post.title}`} className={button}>Edit</Link>
                  <button type="button" className={button} aria-label={`Duplicate ${post.title}`} onClick={() => handleAction(post, 'duplicate')}>Duplicate</button>
                  <button type="button" className={`${button} text-error-600 dark:text-red-300`} aria-label={`Delete ${post.title}`} onClick={() => { setDeleteError(''); setPendingDelete(post); }}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
      {pendingDelete && <DeletePostDialog title={pendingDelete.title} error={deleteError} onClose={() => setPendingDelete(null)} onConfirm={() => handleAction(pendingDelete, 'delete')} />}
    </main>
  );
}
