import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import DeedsClient from './client';

export const metadata: Metadata = pageMetadata({
  title: 'A Deed Is More Than A Document in 110024',
  description: 'Explore sale deed, gift deed, will, partition, rent agreement and more. Expert drafting and registration across Lajpat Nagar, Defence Colony and Pincode 110024.',
  path: '/deeds',
});

export default function DeedsPage() {
  return <DeedsClient />;
}
