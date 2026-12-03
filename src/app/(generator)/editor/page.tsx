import type { Metadata } from 'next';
import PostEditor from '@/components/posts/post-editor';

export const metadata: Metadata = {
  title: 'Post editor',
};

export default function EditorPage() {
  return <PostEditor />;
}
