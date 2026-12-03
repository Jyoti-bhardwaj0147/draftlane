import type { Metadata } from 'next';
import PostLibrary from '@/components/posts/post-library';

export const metadata: Metadata = { title: 'Library' };

export default function LibraryPage() {
  return <PostLibrary />;
}
