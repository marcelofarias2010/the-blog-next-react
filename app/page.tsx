import { PostFeatured } from '@/src/components/PostFeatured';
import { PostsList } from '@/src/components/PostList';
import { SpinLoader } from '@/src/components/SpinLoader';
import { Suspense } from 'react';

export const dynamic = 'force-static';

export default function HomePage() {
  return (
    <Suspense fallback={<SpinLoader className='min-h-20 mb-16' />}>
      <PostFeatured />
      <PostsList />
    </Suspense>
  );
}
