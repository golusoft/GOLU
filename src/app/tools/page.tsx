import type { Metadata } from 'next';
import Link from 'next/link';
import { allTools } from '@/lib/tools';
import { categories } from '@/lib/categories';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonLd } from '@/components/json-ld';
import { ToolsGrid } from '@/components/tools-grid';
import { AdSlot } from '@/components/ads/ad-slot';
import { cn } from '@/lib/utils';

export const metadata: Metadata = buildMetadata({
  title: 'All Free Image & PDF Tools',
  description: 'Browse all 100+ free online tools to compress, convert, resize, merge, split and edit your images and PDFs. No signup, no watermark.',
  path: '/tools',
  keywords: ['all free tools', 'image tools', 'pdf tools', 'online tools']
});

interface PageProps { searchParams: Promise<{ group?: string; category?: string }> }

export default async function ToolsDirectoryPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const group = sp.group;
  const cat = sp.category;

  let filtered = allTools;
  if (group === 'image') filtered = filtered.filter((t) => categories.find((c) => c.slug === t.category)?.group === 'image');
  if (group === 'pdf') filtered = filtered.filter((t) => categories.find((c) => c.slug === t.category)?.group === 'pdf');
  if (cat) filtered = filtered.filter((t) => t.category === cat);

  const heading = cat
    ? `${categories.find((c) => c.slug === cat)?.title ?? 'Tools'}`
    : group === 'image' ? 'All image tools'
    : group === 'pdf' ? 'All PDF tools'
    : 'All tools';

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Tools', url: '/tools' }])} />
      <div className="container py-6">
        <Breadcrumbs items={[{ href: '/tools', label: 'Tools' }]} className="mb-4" />
        <h1 className="text-3xl md:text-4xl font-display font-bold">{heading}</h1>
        <p className="mt-2 text-muted-foreground">
          {filtered.length} tools — fast, free, and no signup required.
        </p>
      </div>

      {/* filter bar */}
      <div className="container">
        <div className="flex flex-wrap gap-2">
          <FilterPill href="/tools" active={!group && !cat} label="All" />
          <FilterPill href="/tools?group=image" active={group === 'image' && !cat} label="Image" />
          <FilterPill href="/tools?group=pdf" active={group === 'pdf' && !cat} label="PDF" />
          {categories.map((c) => (
            <FilterPill
              key={c.slug}
              href={`/tools?category=${c.slug}`}
              active={cat === c.slug}
              label={c.shortTitle}
            />
          ))}
        </div>
      </div>

      <div className="container mt-6">
        <ToolsGrid tools={filtered} />
      </div>

      <div className="container mt-10">
        <AdSlot format="horizontal" slot="tools-bottom" />
      </div>
    </>
  );
}

function FilterPill({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'rounded-full border px-3 py-1.5 text-xs font-medium transition',
        active ? 'bg-foreground text-background border-foreground' : 'bg-background hover:bg-accent'
      )}
    >
      {label}
    </Link>
  );
}
