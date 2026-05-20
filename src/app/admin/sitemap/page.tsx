import { allTools } from '@/lib/tools';
import { categories } from '@/lib/categories';
import { blogPosts } from '@/lib/blog';
import { siteConfig } from '@/lib/site';
import { CheckCircle2 } from 'lucide-react';

export default function AdminSitemapPage() {
  const total = allTools.length + categories.length + blogPosts.length + 17;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-display font-bold">Sitemap</h1>
        <p className="text-sm text-muted-foreground">{total} URLs published in <code className="rounded bg-muted px-1.5 py-0.5 text-xs">/sitemap.xml</code>.</p>
      </header>

      <div className="rounded-xl border bg-card p-5">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          <p className="text-sm font-semibold">Sitemap is auto-generated</p>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Defined as Next.js App Router convention at <code className="rounded bg-muted px-1.5 py-0.5">src/app/sitemap.ts</code>. Revalidates hourly.
        </p>
        <a href={`${siteConfig.url}/sitemap.xml`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
          Open live sitemap →
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Card label="Static pages" value="17" />
        <Card label="Tools" value={String(allTools.length)} />
        <Card label="Categories" value={String(categories.length)} />
        <Card label="Blog posts" value={String(blogPosts.length)} />
      </div>
    </div>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-display font-bold">{value}</p>
    </div>
  );
}
