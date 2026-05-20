import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import { getNewTools, allTools } from '@/lib/tools';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ToolsGrid } from '@/components/tools-grid';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'New Tools',
  description: 'The latest free image and PDF tools added to GOLU. Fresh and free, always.',
  path: '/new'
});

export default function NewToolsPage() {
  const news = getNewTools(50);
  const padded = news.length >= 6 ? news : [...news, ...allTools.slice(0, 6 - news.length)];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'New', url: '/new' }])} />
      <div className="container py-6">
        <Breadcrumbs items={[{ href: '/new', label: 'New' }]} className="mb-4" />
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg">
            <Sparkles className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold">New tools</h1>
            <p className="text-sm text-muted-foreground">Fresh additions to the GOLU lineup.</p>
          </div>
        </div>
      </div>

      <div className="container">
        <ToolsGrid tools={padded} />
      </div>
    </>
  );
}
