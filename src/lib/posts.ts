export const POST_PLATFORMS = {
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  x: 'X',
} as const;

export type PostPlatform = keyof typeof POST_PLATFORMS;

export type Post = {
  id: string;
  title: string;
  platform: PostPlatform;
  caption: string;
  status: 'draft' | 'planned';
  plannedAt: string | null;
  updatedAt: string;
};

export const POSTS_STORAGE_KEY = 'draftlane-posts-v1';
export const TITLE_LIMIT = 120;
export const CAPTION_LIMIT = 5000;

export const SAMPLE_POSTS: Post[] = [
  {
    id: 'sample-studio-introduction',
    title: 'Introducing the studio',
    platform: 'linkedin',
    caption: 'A small studio. A fresh perspective.\n\nWe help independent brands turn thoughtful ideas into clear, useful design. This week, we are opening the doors and sharing a little of the process behind our work.\n\nWhat are you building next?',
    status: 'draft',
    plannedAt: null,
    updatedAt: '2026-11-17T09:00:00.000Z',
  },
  {
    id: 'sample-behind-the-scenes',
    title: 'A moment behind the scenes',
    platform: 'instagram',
    caption: 'Before the finished piece, there is a desk full of ideas.\n\nA few sketches, a second cup of coffee, and one direction we cannot wait to explore. Here is a little look at the work in progress.\n\n#BehindTheScenes #CreativeProcess',
    status: 'draft',
    plannedAt: null,
    updatedAt: '2026-11-17T08:00:00.000Z',
  },
  {
    id: 'sample-writing-tip',
    title: 'A small writing reminder',
    platform: 'x',
    caption: 'A useful first draft does not need to say everything.\n\nPick one idea. Give it a clear opening. Leave your reader with something to try.',
    status: 'draft',
    plannedAt: null,
    updatedAt: '2026-11-17T07:00:00.000Z',
  },
];

type PostStorage = Pick<Storage, 'getItem' | 'setItem'>;

function isPost(value: unknown): value is Post {
  if (!value || typeof value !== 'object') return false;
  const post = value as Partial<Post>;
  const validPlannedDate = post.plannedAt === null || (
    typeof post.plannedAt === 'string' && Number.isFinite(Date.parse(post.plannedAt)) &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(post.plannedAt) || new Date(post.plannedAt).toISOString().slice(0, 10) === post.plannedAt)
  );
  return (
    typeof post.id === 'string' && post.id.length > 0 &&
    typeof post.title === 'string' && post.title.trim().length > 0 && post.title.length <= TITLE_LIMIT &&
    typeof post.caption === 'string' && post.caption.trim().length > 0 && post.caption.length <= CAPTION_LIMIT &&
    typeof post.platform === 'string' && Object.hasOwn(POST_PLATFORMS, post.platform) &&
    (post.status === 'draft' || post.status === 'planned') &&
    validPlannedDate &&
    (post.status !== 'draft' || post.plannedAt === null) &&
    (post.status !== 'planned' || post.plannedAt !== null) &&
    typeof post.updatedAt === 'string' && Number.isFinite(Date.parse(post.updatedAt))
  );
}

export function loadPosts(storage: PostStorage): Post[] {
  const stored = storage.getItem(POSTS_STORAGE_KEY);
  if (stored === null) {
    const posts = SAMPLE_POSTS.map((post) => ({ ...post }));
    storage.setItem(POSTS_STORAGE_KEY, JSON.stringify({ version: 1, posts }));
    return posts;
  }

  const data: unknown = JSON.parse(stored);
  if (!data || typeof data !== 'object' || !('version' in data) || data.version !== 1 ||
    !('posts' in data) || !Array.isArray(data.posts) || !data.posts.every(isPost) ||
    new Set(data.posts.map((post) => post.id)).size !== data.posts.length) {
    throw new Error('Saved drafts could not be read.');
  }
  return data.posts;
}

export function savePost(storage: PostStorage, post: Post, requireExisting = false): Post[] {
  if (!isPost(post)) throw new Error('Add a valid title, platform, and caption.');
  // Read the latest collection so saving does not discard posts from another tab.
  const posts = loadPosts(storage);
  if (requireExisting && !posts.some((item) => item.id === post.id)) {
    throw new Error('This post was deleted. Start a new draft to save a copy.');
  }
  const updated = [post, ...posts.filter((item) => item.id !== post.id)];
  storage.setItem(POSTS_STORAGE_KEY, JSON.stringify({ version: 1, posts: updated }));
  return updated;
}

export function deletePost(storage: PostStorage, id: string): Post[] {
  const posts = loadPosts(storage).filter((post) => post.id !== id);
  storage.setItem(POSTS_STORAGE_KEY, JSON.stringify({ version: 1, posts }));
  return posts;
}

export function duplicatePost(storage: PostStorage, id: string): Post[] {
  const posts = loadPosts(storage);
  const original = posts.find((post) => post.id === id);
  if (!original) throw new Error('This post no longer exists.');
  const copy: Post = {
    ...original,
    id: globalThis.crypto?.randomUUID?.() ?? `post-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,
    title: `${original.title.slice(0, TITLE_LIMIT - 7)} (copy)`,
    status: 'draft',
    plannedAt: null,
    updatedAt: new Date().toISOString(),
  };
  const updated = [copy, ...posts];
  storage.setItem(POSTS_STORAGE_KEY, JSON.stringify({ version: 1, posts: updated }));
  return updated;
}

export function filterPosts(posts: Post[], search: string, platform: PostPlatform | 'all', status: Post['status'] | 'all'): Post[] {
  const query = search.trim().toLowerCase();
  return posts.filter((post) =>
    (platform === 'all' || post.platform === platform) &&
    (status === 'all' || post.status === status) &&
    (!query || `${post.title} ${post.caption}`.toLowerCase().includes(query))
  ).sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}
