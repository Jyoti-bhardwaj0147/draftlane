import type { Metadata } from 'next';
import PostCalendar from '@/components/posts/post-calendar';

export const metadata: Metadata = { title: 'Calendar' };

export default function CalendarPage() {
  return <PostCalendar />;
}
