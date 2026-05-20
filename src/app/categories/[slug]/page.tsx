import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categories, getCategory } from '@/lib/categories';
import { getToolsByCategory } from '@/lib/tools';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonLd } from '@/components/json-ld';
import { ToolsGrid } from '@/components/tools-grid';
import { Icon } from '@/components/icon';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { AdSlot } from '@/components/ads/ad-slot';
import { cn } from '@/lib/utils';

export const dynamicParams = false;

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return {};
  return buildMetadata({
    title: cat.title,
    description: `${cat.description} Browse ${getToolsByCategory(cat.slug).length} free tools — no signup, no watermarks.`,
    path: `/categories/${cat.slug}`
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();
  const tools = getToolsByCategory(cat.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Categories', url: '/categories' },
          { name: cat.title, url: `/categories/${cat.slug}` }
        ])}
      />
      <div className="container py-6">
        <Breadcrumbs
          items={[
            { href: '/categories', label: 'Categories' },
            { href: `/categories/${cat.slug}`, label: cat.shortTitle }
          ]}
          className="mb-4"
        />

        <div className="rounded-2xl border bg-card p-6 md:p-8 gradient-mesh flex flex-col md:flex-row md:items-center gap-4">
          <span className={cn('grid h-14 w-14 place-items-center rounded-xl text-white shadow-lg bg-gradient-to-br', cat.accent)}>
            <Icon name={cat.icon} className="h-7 w-7" />
          </span>
          <div>
            <h1 className="text-3xl font-display font-bold">{cat.title}</h1>
            <p className="mt-2 text-muted-foreground max-w-2xl">{cat.description}</p>
          </div>
        </div>
      </div>

      <div className="container">
        <ToolsGrid tools={tools} />
      </div>

      <div className="container mt-10">
        <AdSlot format="horizontal" slot="category-bottom" />
      </div>
    </>
  );
}
