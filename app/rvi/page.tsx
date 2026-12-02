import type { Metadata } from 'next';
import { RVIView } from '@/components/views/RVIView';

export const metadata: Metadata = { title: 'كيف نحسب RVI' };

export default function Page() {
  return <RVIView v={{}} />;
}
