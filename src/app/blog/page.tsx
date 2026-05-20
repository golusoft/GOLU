import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { blogPosts } from '@/lib/blog';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = buildMetadata({
  title: 'Blog — Tutorials & Guides',
  description: 'Practical tutorials, guides and tips for image and PDF tools — written by the GOLU team.',
  path: '/blog'
});

function fmt(date: string) {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'GOLU Blog',
            url: '/blog',
            blogPost: blogPosts.map((p) => ({
              '@type': 'BlogPosting',
              headline: p.title,
              datePublished: p.date,
              author: { '@type': 'Person', name: p.author }
            }))
          }
        ]}
      />
      <div className="container py-6">
        <Breadcrumbs items={[{ href: '/blog', label: 'Blog' }]} className="mb-4" />
        <h1 className="text-3xl md:text-4xl font-display font-bold">Tutorials & guides</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Practical, no-nonsense walkthroughs for the most common image and PDF tasks.
        </p>
      </div>

      <div className="container">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.tags.map((t) => <Badge key={t} variant="secondary">{t}</Badge>)}
                </div>
                <h2 className="font-display text-lg font-semibold leading-tight group-hover:text-primary transition">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3 flex-1">{post.excerpt}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {fmt(post.date)}</span>
                  {post.read && <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.read} min</span>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
