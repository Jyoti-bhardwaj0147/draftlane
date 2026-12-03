const { test } = require('node:test');
const assert = require('node:assert/strict');
const { dateKey, isCalendarDate, plannedDate, monthDays, postsForDay, overviewPosts } = require('../src/lib/calendar.ts');
const { loadPosts, savePost, SAMPLE_POSTS, POSTS_STORAGE_KEY } = require('../src/lib/posts.ts');

test('overview derives counts and upcoming plans from saved posts without altering them', () => {
  const posts = [
    { ...SAMPLE_POSTS[0], id: 'past', status: 'planned', plannedAt: '2026-11-01' },
    { ...SAMPLE_POSTS[1], id: 'today', status: 'planned', plannedAt: '2026-11-17' },
    { ...SAMPLE_POSTS[2], id: 'future', status: 'planned', plannedAt: '2026-11-20' },
    { ...SAMPLE_POSTS[0], id: 'draft', updatedAt: '2026-11-18T12:00:00Z' },
  ];
  const original = JSON.stringify(posts);
  const summary = overviewPosts(posts, '2026-11-17');
  assert.deepEqual([summary.total, summary.drafts, summary.planned, summary.today], [4, 1, 3, 1]);
  assert.deepEqual(summary.upcoming.map((post) => post.id), ['today', 'future']);
  assert.equal(summary.recent[0].id, 'draft');
  assert.equal(JSON.stringify(posts), original);
  assert.equal(overviewPosts([], '2026-11-17').total, 0);
});

test('calendar dates validate leap years and reject impossible dates', () => {
  assert.equal(isCalendarDate('2028-02-29'), true);
  assert.equal(plannedDate('2027-02-29'), '');
  for (const value of ['2027-02-29', '2026-04-31', '2026-13-01', '2026-1-01', 'invalid']) {
    assert.equal(isCalendarDate(value), false);
  }
});

test('date-only plans retain the chosen day across time zones', () => {
  const previous = process.env.TZ;
  try {
    for (const zone of ['America/Los_Angeles', 'Asia/Kolkata', 'Pacific/Auckland']) {
      process.env.TZ = zone;
      assert.equal(plannedDate('2026-12-01'), '2026-12-01');
      assert.equal(dateKey(new Date(2026, 11, 1, 12)), '2026-12-01');
    }
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});

test('month grid aligns weekdays, leap days, and year rollover', () => {
  const february = monthDays(2028, 1);
  assert.equal(february[2], '2028-02-01');
  assert.equal(february.filter(Boolean).length, 29);
  assert.equal(february.length % 7, 0);
  assert.equal(monthDays(2026, 12).filter(Boolean)[0], '2027-01-01');
  assert.equal(monthDays(2026, -1).filter(Boolean)[0], '2025-12-01');
});

test('planning, rescheduling and returning to draft survive storage reloads', () => {
  const values = new Map();
  const storage = { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
  const post = { ...SAMPLE_POSTS[0], status: 'planned', plannedAt: '2026-12-01' };
  savePost(storage, post);
  assert.equal(postsForDay(loadPosts(storage), '2026-12-01').length, 1);
  savePost(storage, { ...post, plannedAt: '2027-01-02' }, true);
  assert.equal(postsForDay(loadPosts(storage), '2026-12-01').length, 0);
  assert.equal(postsForDay(loadPosts(storage), '2027-01-02').length, 1);
  savePost(storage, { ...post, status: 'draft', plannedAt: null }, true);
  assert.equal(postsForDay(loadPosts(storage), '2027-01-02').length, 0);
  assert.equal(JSON.parse(values.get(POSTS_STORAGE_KEY)).posts[0].plannedAt, null);
});

test('day lists exclude drafts and include multiple planned posts', () => {
  const posts = SAMPLE_POSTS.map((post) => ({ ...post, status: 'planned', plannedAt: '2026-12-01' }));
  posts[0].status = 'draft';
  assert.equal(postsForDay(posts, '2026-12-01').length, 2);
  assert.equal(postsForDay(posts, '2026-12-02').length, 0);
});
