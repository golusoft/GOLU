import type { Metadata } from 'next';
import { Search as SearchIcon } from 'lucide-react';
import { searchTools } from '@/lib/tools';
import { ToolsGrid } from '@/components/tools-grid';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Search Tools',
  description: 'Search 100+ free image and PDF tools. Find compressors, converters, resizers, mergers and more.',
  path: '/search',
  noindex: true
});

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  const q = (sp.q ?? '').slice(0, 80);
  const results = q ? searchTools(q, 60) : [];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Search', url: '/search' }])} />
      <div className="container py-6">
        <Breadcrumbs items={[{ href: '/search', label: 'Search' }]} className="mb-4" />
        <h1 className="text-3xl md:text-4xl font-display font-bold">Search tools</h1>

        <form method="get" className="mt-4">
          <label className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3 focus-within:ring-2 focus-within:ring-ring">
            <SearchIcon className="h-5 w-5 text-muted-foreground" />
            <input
              name="q"
              defaultValue={q}
              autoFocus
              placeholder="Try 'compress to 50kb', 'merge pdf', 'jpg to png'…"
              className="flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
          </label>
        </form>

        {q && (
          <p className="mt-4 text-sm text-muted-foreground">
            {results.length} results for <span className="font-medium text-foreground">"{q}"</span>
          </p>
        )}
      </div>

      <div className="container">
        {q ? <ToolsGrid tools={results} /> : (
          <div className="rounded-xl border bg-card p-10 text-center text-sm text-muted-foreground">
            Type a tool name, file format or what you want to do.
          </div>
        )}
      </div>
    </>
  );
}
