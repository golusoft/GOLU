import type { Metadata } from 'next';
import { categories } from '@/lib/categories';
import { getToolsByCategory } from '@/lib/tools';
import { CategoryCard } from '@/components/category-card';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { AdSlot } from '@/components/ads/ad-slot';

export const metadata: Metadata = buildMetadata({
  title: 'All Categories',
  description: 'Explore every category of free image and PDF tools — compress, convert, resize, edit, organize and more.',
  path: '/categories'
});

export default function CategoriesIndexPage() {
  const imageCats = categories.filter((c) => c.group === 'image');
  const pdfCats = categories.filter((c) => c.group === 'pdf');

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Categories', url: '/categories' }])} />
      <div className="container py-6">
        <Breadcrumbs items={[{ href: '/categories', label: 'Categories' }]} className="mb-4" />
        <h1 className="text-3xl md:text-4xl font-display font-bold">All categories</h1>
        <p className="mt-2 text-muted-foreground">10 categories spanning every image and PDF chore you'll ever face.</p>
      </div>

      <section className="container mt-6">
        <h2 className="text-xl font-display font-bold mb-3">Image tools</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {imageCats.map((c) => (
            <CategoryCard key={c.slug} category={c} count={getToolsByCategory(c.slug).length} />
          ))}
        </div>
      </section>

      <section className="container mt-10">
        <h2 className="text-xl font-display font-bold mb-3">PDF tools</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {pdfCats.map((c) => (
            <CategoryCard key={c.slug} category={c} count={getToolsByCategory(c.slug).length} />
          ))}
        </div>
      </section>

      <div className="container mt-10">
        <AdSlot format="horizontal" slot="categories-bottom" />
      </div>
    </>
  );
}
