import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { allTools } from '@/lib/tools';
import { categories, getCategory } from '@/lib/categories';
import { Badge } from '@/components/ui/badge';

export default function AdminToolsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-display font-bold">Tools</h1>
        <p className="text-sm text-muted-foreground">All {allTools.length} tools registered in the catalog.</p>
      </header>

      <div className="rounded-xl border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-3">Tool</th>
              <th className="text-left px-4 py-3">Category</th>
              <th className="text-left px-4 py-3">Processor</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-right px-4 py-3">Open</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {allTools.map((t) => {
              const cat = getCategory(t.category)!;
              return (
                <tr key={t.slug} className="hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <p className="font-medium">{t.title}</p>
                    <p className="text-xs text-muted-foreground">/tools/{t.slug}</p>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{cat.shortTitle}</td>
                  <td className="px-4 py-3">
                    <code className="text-xs rounded bg-muted px-1.5 py-0.5">{t.processor}</code>
                  </td>
                  <td className="px-4 py-3">
                    {t.comingSoon ? (
                      <Badge variant="secondary">Coming soon</Badge>
                    ) : t.trending ? (
                      <Badge variant="warning">Trending</Badge>
                    ) : t.isNew ? (
                      <Badge variant="success">New</Badge>
                    ) : (
                      <Badge variant="outline">Live</Badge>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/tools/${t.slug}`} className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                      Open <ExternalLink className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl border bg-card p-4">
        <h3 className="text-sm font-semibold mb-2">By category</h3>
        <div className="flex flex-wrap gap-2 text-xs">
          {categories.map((c) => {
            const count = allTools.filter((t) => t.category === c.slug).length;
            return (
              <span key={c.slug} className="rounded-full border bg-background px-2.5 py-1">
                {c.shortTitle} <span className="text-muted-foreground">{count}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
