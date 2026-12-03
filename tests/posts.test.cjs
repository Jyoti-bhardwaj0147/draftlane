const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadPosts, savePost, deletePost, duplicatePost, filterPosts, SAMPLE_POSTS, POSTS_STORAGE_KEY } = require('../src/lib/posts.ts');

function createStorage(initial) {
  const values = new Map(initial === undefined ? [] : [[POSTS_STORAGE_KEY, initial]]);
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test('rejects impossible planned dates and inconsistent draft status before writing', () => {
  const storage = createStorage();
  for (const values of [
    { status: 'planned', plannedAt: '2026-02-30' },
    { status: 'planned', plannedAt: null },
    { status: 'draft', plannedAt: '2026-12-01' },
  ]) assert.throws(() => savePost(storage, { ...SAMPLE_POSTS[0], ...values }));
  assert.equal(storage.getItem(POSTS_STORAGE_KEY), null);
});

test('duplicates a saved post with its own identity and bounded title as an unplanned draft', () => {
  const storage = createStorage();
  const original = { ...SAMPLE_POSTS[0], title: 'a'.repeat(120), status: 'planned', plannedAt: '2026-12-01T12:00:00Z' };
  savePost(storage, original);
  const copy = duplicatePost(storage, original.id)[0];
  assert.notEqual(copy.id, original.id);
  assert.equal(copy.title.length, 120);
  assert.ok(copy.title.endsWith(' (copy)'));
  assert.equal(copy.caption, original.caption);
  assert.equal(copy.status, 'draft');
  assert.equal(copy.plannedAt, null);
  assert.deepEqual(loadPosts(storage).find((post) => post.id === original.id), original);
  assert.throws(() => duplicatePost(storage, 'missing'));
});

test('deletion persists and deleting every post does not reseed samples', () => {
  const storage = createStorage();
  for (const post of loadPosts(storage)) deletePost(storage, post.id);
  assert.deepEqual(loadPosts(storage), []);
});

test('an editor cannot silently restore a post deleted in another tab', () => {
  const storage = createStorage();
  const post = loadPosts(storage)[0];
  deletePost(storage, post.id);
  assert.throws(() => savePost(storage, { ...post, caption: 'Unsaved changes' }, true), /deleted/);
  assert.ok(!loadPosts(storage).some((item) => item.id === post.id));
});

test('search, platform and status filters combine without mutating the collection', () => {
  const posts = [
    { ...SAMPLE_POSTS[0], title: 'Launch', caption: 'Our new studio', updatedAt: '2026-11-01T00:00:00Z' },
    { ...SAMPLE_POSTS[1], caption: 'Studio launch', status: 'planned', plannedAt: '2026-12-01T00:00:00Z' },
  ];
  assert.equal(filterPosts(posts, ' STUDIO ', 'all', 'all').length, 2);
  assert.equal(filterPosts(posts, 'launch', 'instagram', 'planned')[0].id, posts[1].id);
  assert.equal(filterPosts(posts, 'launch', 'linkedin', 'planned').length, 0);
  assert.equal(filterPosts(posts, '', 'all', 'all')[0].id, posts[1].id);
  assert.equal(posts[0].title, 'Launch');
});

test('library actions preserve unreadable storage and surface write failures', () => {
  const corrupt = createStorage('{bad');
  assert.throws(() => deletePost(corrupt, SAMPLE_POSTS[0].id));
  assert.throws(() => duplicatePost(corrupt, SAMPLE_POSTS[0].id));
  assert.equal(corrupt.getItem(POSTS_STORAGE_KEY), '{bad');
  const full = { getItem: () => JSON.stringify({ version: 1, posts: SAMPLE_POSTS }), setItem: () => { throw new Error('Full'); } };
  assert.throws(() => deletePost(full, SAMPLE_POSTS[0].id), /Full/);
  assert.throws(() => duplicatePost(full, SAMPLE_POSTS[0].id), /Full/);
});

test('seeds sample drafts once and restores them from storage', () => {
  const storage = createStorage();
  assert.deepEqual(loadPosts(storage), SAMPLE_POSTS);
  assert.deepEqual(loadPosts(storage), SAMPLE_POSTS);
  assert.equal(JSON.parse(storage.getItem(POSTS_STORAGE_KEY)).version, 1);
});

test('preserves an intentionally empty collection instead of reseeding it', () => {
  const storage = createStorage(JSON.stringify({ version: 1, posts: [] }));
  assert.deepEqual(loadPosts(storage), []);
});

test('new drafts survive reload and edits update the same record', () => {
  const storage = createStorage();
  const post = { ...SAMPLE_POSTS[0], id: 'my-first-post', title: 'My first post' };
  savePost(storage, post);
  const persistedStorage = createStorage(storage.getItem(POSTS_STORAGE_KEY));
  assert.deepEqual(loadPosts(persistedStorage)[0], post);
  const edited = { ...post, caption: 'A revised caption', platform: 'x' };
  savePost(persistedStorage, edited);
  const reloaded = loadPosts(persistedStorage);
  assert.deepEqual(reloaded[0], edited);
  assert.equal(reloaded.filter((item) => item.id === post.id).length, 1);
  assert.equal(reloaded.length, SAMPLE_POSTS.length + 1);
});

test('a save keeps drafts added by another tab', () => {
  const storage = createStorage();
  loadPosts(storage);
  const otherTabPost = { ...SAMPLE_POSTS[0], id: 'other-tab' };
  savePost(storage, otherTabPost);
  savePost(storage, { ...SAMPLE_POSTS[1], id: 'this-tab' });
  assert.ok(loadPosts(storage).some((post) => post.id === otherTabPost.id));
});

test('does not overwrite corrupt, invalid, duplicate, or future-version data', () => {
  const badValues = [
    '{broken json',
    JSON.stringify({ version: 2, posts: SAMPLE_POSTS }),
    JSON.stringify({ version: 1, posts: [{ ...SAMPLE_POSTS[0], platform: 'unknown' }] }),
    JSON.stringify({ version: 1, posts: [{ ...SAMPLE_POSTS[0], title: '   ' }] }),
    JSON.stringify({ version: 1, posts: [SAMPLE_POSTS[0], SAMPLE_POSTS[0]] }),
    JSON.stringify({ version: 1, posts: [{ ...SAMPLE_POSTS[0], updatedAt: 'invalid' }] }),
  ];
  for (const value of badValues) {
    const storage = createStorage(value);
    assert.throws(() => loadPosts(storage));
    assert.throws(() => savePost(storage, SAMPLE_POSTS[1]));
    assert.equal(storage.getItem(POSTS_STORAGE_KEY), value);
  }
});

test('propagates blocked or full storage instead of reporting a successful save', () => {
  const blocked = { getItem: () => { throw new Error('Access denied'); }, setItem: () => {} };
  assert.throws(() => loadPosts(blocked), /Access denied/);
  const full = { getItem: () => JSON.stringify({ version: 1, posts: SAMPLE_POSTS }), setItem: () => { throw new Error('Quota exceeded'); } };
  assert.throws(() => savePost(full, SAMPLE_POSTS[0]), /Quota exceeded/);
});

test('rejects invalid draft content before writing', () => {
  const storage = createStorage();
  for (const values of [{ title: '' }, { caption: '   ' }, { title: 'a'.repeat(121) }, { caption: 'a'.repeat(5001) }]) {
    assert.throws(() => savePost(storage, { ...SAMPLE_POSTS[0], ...values }));
  }
  assert.equal(storage.getItem(POSTS_STORAGE_KEY), null);
});
