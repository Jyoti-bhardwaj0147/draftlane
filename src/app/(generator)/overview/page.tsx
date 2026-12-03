import type { Metadata } from 'next';
import PostOverview from '@/components/posts/post-overview';

export const metadata: Metadata = { title: 'Overview' };

export default function OverviewPage() {
  return <PostOverview />;
}
