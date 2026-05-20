import type { Metadata } from 'next';
import Link from 'next/link';
import { LayoutDashboard, Wrench, Search, FileText, BarChart3, Upload, Megaphone, Map, AlertTriangle, ArrowLeft } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Admin',
  description: 'GOLU admin panel.',
  path: '/admin',
  noindex: true
});

const nav = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/tools', icon: Wrench, label: 'Tools' },
  { href: '/admin/seo', icon: Search, label: 'SEO' },
  { href: '/admin/blog', icon: FileText, label: 'Blog' },
  { href: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
  { href: '/admin/uploads', icon: Upload, label: 'Uploads' },
  { href: '/admin/ads', icon: Megaphone, label: 'Ad placements' },
  { href: '/admin/sitemap', icon: Map, label: 'Sitemap' },
  { href: '/admin/logs', icon: AlertTriangle, label: 'Error logs' }
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-muted/20">
      <div className="container py-6 grid lg:grid-cols-[240px_1fr] gap-6">
        <aside className="lg:sticky lg:top-20 h-fit rounded-2xl border bg-card p-3">
          <Link href="/" className="flex items-center gap-2 px-2 py-2 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to site
          </Link>
          <nav className="mt-2 space-y-1">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent transition"
              >
                <n.icon className="h-4 w-4" />
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 rounded-lg border-2 border-dashed p-3 text-xs text-muted-foreground">
            <p className="font-semibold text-foreground">Read-only demo</p>
            <p className="mt-1">Wire this up to your DB or CMS to enable editing.</p>
          </div>
        </aside>

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
