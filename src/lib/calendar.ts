import type { Post } from './posts';

export function dateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T12:00:00`);
  return Number.isFinite(date.getTime()) && dateKey(date) === value;
}

// Date-only plans stay on the chosen day regardless of the browser time zone.
export function plannedDate(value: string | null): string {
  if (!value) return '';
  if (isCalendarDate(value)) return value;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? dateKey(date) : '';
}

export function monthDays(year: number, month: number): (string | null)[] {
  const first = new Date(year, month, 1, 12);
  const count = new Date(year, month + 1, 0, 12).getDate();
  const days: (string | null)[] = Array(first.getDay()).fill(null);
  for (let day = 1; day <= count; day++) days.push(dateKey(new Date(year, month, day, 12)));
  while (days.length % 7) days.push(null);
  return days;
}

export function postsForDay(posts: Post[], day: string): Post[] {
  return posts.filter((post) => post.status === 'planned' && plannedDate(post.plannedAt) === day);
}

export function overviewPosts(posts: Post[], today: string) {
  const planned = posts.filter((post) => post.status === 'planned');
  return {
    total: posts.length,
    drafts: posts.filter((post) => post.status === 'draft').length,
    planned: planned.length,
    today: postsForDay(posts, today).length,
    upcoming: planned.filter((post) => plannedDate(post.plannedAt) >= today)
      .sort((a, b) => plannedDate(a.plannedAt).localeCompare(plannedDate(b.plannedAt))).slice(0, 5),
    recent: [...posts].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)).slice(0, 5),
  };
}
