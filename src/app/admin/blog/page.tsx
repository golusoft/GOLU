import Link from 'next/link';
import { ExternalLink, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { blogPosts } from '@/lib/blog';

export default function AdminBlogPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Blog</h1>
          <p className="text-sm text-muted-foreground">{blogPosts.length} posts published.</p>
        </div>
        <Button variant="gradient">
          <Plus className="h-4 w-4" /> New post
        </Button>
      </header>

      <div className="rounded-xl border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-3">Title</th>
              <th className="text-left px-4 py-3">Tags</th>
              <th className="text-left px-4 py-3">Date</th>
              <th className="text-right px-4 py-3">Open</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {blogPosts.map((p) => (
              <tr key={p.slug} className="hover:bg-muted/30">
                <td className="px-4 py-3">
                  <p className="font-medium">{p.title}</p>
                  <p className="text-xs text-muted-foreground">/blog/{p.slug}</p>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{p.tags.join(', ')}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(p.date).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/blog/${p.slug}`} className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                    Open <ExternalLink className="h-3 w-3" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
