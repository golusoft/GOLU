import { Breadcrumbs, type Crumb } from '@/components/breadcrumbs';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbSchema } from '@/lib/seo';

interface StaticPageProps {
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
  updated?: string;
  children: React.ReactNode;
}

export function StaticPage({ title, subtitle, crumbs, updated, children }: StaticPageProps) {
  const lastBreadcrumb = crumbs[crumbs.length - 1];
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: '/' },
          ...crumbs.map((c) => ({ name: c.label, url: c.href }))
        ])}
      />
      <div className="container py-6">
        <Breadcrumbs items={crumbs} className="mb-4" />
        <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-2 text-muted-foreground max-w-2xl">{subtitle}</p>}
        {updated && (
          <p className="mt-2 text-xs text-muted-foreground">Last updated: {updated}</p>
        )}
      </div>

      <article className="container max-w-3xl static-content space-y-4">
        {children}
      </article>

      {/* Hidden anchor used for last-crumb so component is referenced */}
      <span className="sr-only" aria-hidden>{lastBreadcrumb?.label}</span>
    </>
  );
}
