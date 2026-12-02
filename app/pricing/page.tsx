import type { Metadata } from 'next';
import { PricingView } from '@/components/views/PricingView';

export const metadata: Metadata = { title: 'الأسعار والباقات' };

export default function Page() {
  return <PricingView v={{}} />;
}
