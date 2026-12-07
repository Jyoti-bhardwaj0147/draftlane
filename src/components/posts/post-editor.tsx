'use client';

import DraftLoader from '@/components/draft-loader';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { isCalendarDate, plannedDate } from '@/lib/calendar';
import { toast } from 'sonner';
import { Input } from '@/components/ui/inputs';
import { Textarea } from '@/components/ui/inputs/textarea';
import { Label } from '@/components/ui/label';
import { CopyToClipboard } from '@/components/copy-to-clipboard';
import {
  CAPTION_LIMIT, TITLE_LIMIT, POST_PLATFORMS, loadPosts, savePost,
  type Post, type PostPlatform,
} from '@/lib/posts';

type PostFields = Pick<Post, 'title' | 'platform' | 'caption'> & { plannedDate: string };
const EMPTY_POST: PostFields = { title: '', platform: 'linkedin', caption: '', plannedDate: '' };
const panelClass = 'rounded-3xl border border-gray-200 bg-white p-5 sm:p-7 dark:border-gray-800 dark:bg-dark-primary';
const secondaryButton = 'inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10';

export default function PostEditor({ postId }: { postId?: string }) {
  const [fields, setFields] = useState<PostFields>(EMPTY_POST);
  const [activePost, setActivePost] = useState<Post | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [storageError, setStorageError] = useState('');
  const [formError, setFormError] = useState('');
  const [saveMessage, setSaveMessage] = useState('');

  const baseline = activePost ?? EMPTY_POST;
  const isDirty = fields.title !== baseline.title || fields.caption !== baseline.caption || fields.platform !== baseline.platform || fields.plannedDate !== plannedDate(activePost?.plannedAt ?? null);

  useEffect(() => {
    try {
      const savedPosts = loadPosts(window.localStorage);
      setPosts(savedPosts);
      if (postId) {
        const selected = savedPosts.find((post) => post.id === postId);
        if (selected) {
          setActivePost(selected);
          setFields({ title: selected.title, platform: selected.platform, caption: selected.caption, plannedDate: plannedDate(selected.plannedAt) });
        } else {
          setStorageError('This post no longer exists. You can start a new draft or return to the Library.');
        }
      }
    } catch {
      setPosts([]);
      setStorageError('Local drafts could not be loaded. You can still write and copy your caption. Existing saved data has not been replaced.');
    } finally {
      setIsLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    if (!isDirty) return;
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warnBeforeLeaving);
    const warnBeforeNavigation = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download') || link.getAttribute('href')?.startsWith('#') || link.href === window.location.href) return;
      if (!window.confirm('Discard your unsaved changes and leave the editor?')) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    document.addEventListener('click', warnBeforeNavigation, true);
    return () => {
      window.removeEventListener('beforeunload', warnBeforeLeaving);
      document.removeEventListener('click', warnBeforeNavigation, true);
    };
  }, [isDirty]);

  function updateField<K extends keyof PostFields>(key: K, value: PostFields[K]) {
    setFields((previous) => ({ ...previous, [key]: value }));
    setFormError('');
    setSaveMessage('');
  }

  function openPost(post: Post | null) {
    if (post && post.id === activePost?.id) return;
    if (isDirty && !window.confirm('Discard your unsaved changes and open another draft?')) return;
    setActivePost(post);
    setFields(post ? { title: post.title, platform: post.platform, caption: post.caption, plannedDate: plannedDate(post.plannedAt) } : EMPTY_POST);
    setFormError('');
    setSaveMessage('');
  }

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fields.title.trim() || !fields.caption.trim()) {
      setFormError('Add a title and caption before saving your draft.');
      document.getElementById(!fields.title.trim() ? 'post-title' : 'post-caption')?.focus();
      return;
    }
    if (fields.plannedDate && !isCalendarDate(fields.plannedDate)) {
      setFormError('Choose a valid planned date.');
      document.getElementById('post-planned-date')?.focus();
      return;
    }
    try {
      const post: Post = {
        id: activePost?.id ?? window.crypto?.randomUUID?.() ?? `post-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,
        title: fields.title.trim(),
        platform: fields.platform,
        caption: fields.caption.trim(),
        status: fields.plannedDate ? 'planned' : 'draft',
        plannedAt: fields.plannedDate || null,
        updatedAt: new Date().toISOString(),
      };
      const savedPosts = savePost(window.localStorage, post, !!activePost);
      setPosts(savedPosts);
      setActivePost(post);
      setFields({ title: post.title, platform: post.platform, caption: post.caption, plannedDate: plannedDate(post.plannedAt) });
      setStorageError('');
      setFormError('');
      setSaveMessage(post.status === 'planned' ? 'Planned post saved. View it in Calendar.' : 'Draft saved in this browser.');
      toast.success(post.status === 'planned' ? 'Post planned' : 'Draft saved');
    } catch {
      setSaveMessage('');
      setStorageError('Your draft could not be saved. It may have been deleted in another tab, or browser storage may be unavailable, full, or unreadable. Your current text is still here; copy it before leaving.');
    }
  }

  return (
    <main className="min-w-0 bg-gray-50 px-4 py-7 sm:px-7 sm:py-10 dark:bg-dark-secondary">
      <div className="mx-auto max-w-6xl space-y-7">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-2 text-sm font-medium text-primary-500">Draftlane workspace</p>
            <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl dark:text-white/90">Your next post starts here.</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 dark:text-gray-400">Write a caption, preview your words, and save a draft to come back to. Start fresh or open a sample below.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/library" className={secondaryButton}>Library</Link>
            <Link href="/calendar" className={secondaryButton}>Calendar</Link>
            <button type="button" onClick={() => openPost(null)} disabled={isLoading} className={`${secondaryButton} disabled:opacity-50`}>New post</button>
          </div>
        </header>

        {storageError && <p role="alert" className="rounded-2xl border border-error-500/30 bg-error-50 p-4 text-sm text-error-600 dark:bg-error-500/10 dark:text-red-300">{storageError}</p>}

        <div className="grid min-w-0 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <form noValidate onSubmit={handleSave} className={`${panelClass} min-w-0 space-y-5`} aria-busy={isLoading}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90">{activePost ? 'Edit your post' : 'Create a post'}</h2>
              <span className="text-xs text-gray-500 dark:text-gray-400">{isLoading ? 'Loading drafts…' : isDirty ? 'Unsaved changes' : activePost ? (activePost.status === 'planned' ? 'Planned' : 'Draft') : 'New draft'}</span>
            </div>
            <div>
              <Label htmlFor="post-title">Post title</Label>
              <Input id="post-title" name="title" value={fields.title} onChange={(event) => updateField('title', event.target.value)} placeholder="Give this idea a name" maxLength={TITLE_LIMIT} required disabled={isLoading} aria-invalid={!!formError && !fields.title.trim()} aria-describedby="post-title-help post-form-error" />
              <p id="post-title-help" className="mt-2 text-xs text-gray-500 dark:text-gray-400">An internal title to help you find your draft later.</p>
            </div>
            <div>
              <Label htmlFor="post-platform">Platform</Label>
              <select id="post-platform" name="platform" value={fields.platform} onChange={(event) => updateField('platform', event.target.value as PostPlatform)} disabled={isLoading} className="h-12 w-full rounded-full border border-gray-300 bg-white px-5 text-sm text-gray-800 focus:border-primary-500 dark:border-gray-700 dark:bg-dark-primary dark:text-white/90">
                {Object.entries(POST_PLATFORMS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </div>
            <div>
              <Label htmlFor="post-caption">Caption</Label>
              <Textarea id="post-caption" name="caption" value={fields.caption} onChange={(event) => updateField('caption', event.target.value)} rows={9} maxLength={CAPTION_LIMIT} required disabled={isLoading} placeholder="Start with one idea. What would you like to share?" className="resize-y min-h-48" aria-invalid={!!formError && !fields.caption.trim()} aria-describedby="post-caption-help post-form-error" />
              <p id="post-caption-help" className="mt-2 text-right text-xs text-gray-500 dark:text-gray-400">{fields.caption.length.toLocaleString('en')} / {CAPTION_LIMIT.toLocaleString('en')} editor characters</p>
            </div>
            <div>
              <Label htmlFor="post-planned-date">Planned date (optional)</Label>
              <Input id="post-planned-date" type="date" value={fields.plannedDate} onChange={(event) => updateField('plannedDate', event.target.value)} disabled={isLoading} aria-invalid={!!formError && !!fields.plannedDate && !isCalendarDate(fields.plannedDate)} aria-describedby="post-date-help post-form-error" className="dark:[color-scheme:dark]" />
              <p id="post-date-help" className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-400">Choose a day to add this post to Calendar. Clear the date and save to return it to drafts. This does not publish your post.</p>
              {fields.plannedDate && <button type="button" onClick={() => updateField('plannedDate', '')} className="mt-2 min-h-11 text-sm font-medium text-primary-600 dark:text-primary-300">Clear planned date</button>}
            </div>
            {formError && <p id="post-form-error" role="alert" className="text-sm text-error-600 dark:text-red-300">{formError}</p>}
            <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-5 dark:border-gray-800">
              <button type="submit" disabled={isLoading || (!isDirty && !!activePost)} className="rounded-full bg-primary-500 px-6 py-3 text-sm font-medium text-white hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-50">{fields.plannedDate ? 'Save planned post' : 'Save draft'}</button>
              <p role="status" className="text-xs text-gray-500 dark:text-gray-400">{saveMessage || 'Drafts stay in this browser. Save before leaving.'}</p>
            </div>
          </form>

          <section className={`${panelClass} min-w-0`} aria-labelledby="preview-title">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 id="preview-title" className="text-lg font-semibold text-gray-800 dark:text-white/90">Post preview</h2>
              <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600 dark:bg-primary-500/10 dark:text-primary-300">{POST_PLATFORMS[fields.platform]}</span>
            </div>
            <div className={`rounded-2xl border border-gray-200 p-5 transition-[border-radius] duration-200 dark:border-gray-700 ${fields.platform === 'instagram' ? 'rounded-none' : fields.platform === 'x' ? 'rounded-xl' : ''}`}>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-sm font-semibold text-primary-600 dark:bg-primary-500/15 dark:text-primary-300" aria-hidden="true">D</span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-800 dark:text-white/90">Your brand</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{fields.platform === 'x' ? '@yourbrand' : fields.platform === 'instagram' ? 'yourbrand' : 'Your next update'}</p>
                </div>
              </div>
              <p className={`min-h-36 whitespace-pre-wrap wrap-anywhere text-sm leading-7 ${fields.caption.trim() ? 'text-gray-700 dark:text-gray-300' : 'text-gray-400 dark:text-gray-500'}`}>{fields.caption || 'Your caption will appear here as you write.'}</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-gray-500 dark:text-gray-400">Text preview. Nothing is published.</p>
              {fields.caption.trim() && <CopyToClipboard text={fields.caption} />}
            </div>
          </section>
        </div>

        <section aria-labelledby="drafts-title" className={panelClass}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 id="drafts-title" className="text-lg font-semibold text-gray-800 dark:text-white/90">Your posts</h2>
            <span className="text-xs text-gray-500 dark:text-gray-400">{isLoading ? 'Loading…' : `${posts.length} posts in this browser`}</span>
          </div>
          {isLoading ? <DraftLoader label="Loading your saved drafts…" /> : posts.length === 0 ? <p className="text-sm text-gray-500 dark:text-gray-400">No drafts yet. Write your first post above and save it here.</p> : (
            <div className="grid min-w-0 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
              {posts.map((post) => (
                <button key={post.id} type="button" aria-pressed={activePost?.id === post.id} onClick={() => openPost(post)} className={`min-w-0 rounded-2xl border p-4 text-left transition-colors duration-200 ${activePost?.id === post.id ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10' : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-white/5'}`}>
                  <span className="mb-2 block text-xs font-medium text-primary-600 dark:text-primary-300">{POST_PLATFORMS[post.platform]} · {post.status === 'planned' ? 'Planned' : 'Draft'}</span>
                  <span className="block truncate text-sm font-semibold text-gray-800 dark:text-white/90">{post.title}</span>
                  <span className="mt-2 line-clamp-2 wrap-anywhere text-sm leading-6 text-gray-500 dark:text-gray-400">{post.caption}</span>
                  <span className="mt-3 block text-xs text-gray-500 dark:text-gray-400">Open post</span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
