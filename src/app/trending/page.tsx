import type { Metadata } from 'next';
import { Flame } from 'lucide-react';
import { allTools, getTrendingTools } from '@/lib/tools';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ToolsGrid } from '@/components/tools-grid';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { AdSlot } from '@/components/ads/ad-slot';

export const metadata: Metadata = buildMetadata({
  title: 'Trending Tools',
  description: 'The most-used free image and PDF tools right now — compress, convert, resize, merge and more.',
  path: '/trending'
});

export default function TrendingPage() {
  const trending = getTrendingTools(50);
  // Pad with a few popular non-trending tools so the page never feels empty.
  const padded = trending.length >= 12
    ? trending
    : [...trending, ...allTools.filter((t) => !trending.includes(t)).slice(0, 12 - trending.length)];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Trending', url: '/trending' }])} />
      <div className="container py-6">
        <Breadcrumbs items={[{ href: '/trending', label: 'Trending' }]} className="mb-4" />
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-lg">
            <Flame className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold">Trending tools</h1>
            <p className="text-sm text-muted-foreground">What's hot right now.</p>
          </div>
        </div>
      </div>

      <div className="container">
        <ToolsGrid tools={padded} />
      </div>

      <div className="container mt-10">
        <AdSlot format="horizontal" slot="trending-bottom" />
      </div>
    </>
  );
}
