import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { siteConfig } from '@/lib/site';
import { blogPosts, getPostBySlug } from '@/lib/blog';
import { Badge } from '@/components/ui/badge';

export const dynamicParams = false;

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.tags
  });
}

function fmt(date: string) {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blog' },
            { name: post.title, url: `/blog/${post.slug}` }
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            author: { '@type': 'Person', name: post.author },
            datePublished: post.date,
            dateModified: post.date,
            publisher: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
            mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteConfig.url}/blog/${post.slug}` }
          }
        ]}
      />

      <div className="container py-6">
        <Breadcrumbs
          items={[
            { href: '/blog', label: 'Blog' },
            { href: `/blog/${post.slug}`, label: post.title }
          ]}
          className="mb-4"
        />
      </div>

      <article className="container max-w-3xl">
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.map((t) => <Badge key={t} variant="secondary">{t}</Badge>)}
        </div>
        <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-balance">{post.title}</h1>
        <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
          <span>By <strong className="text-foreground">{post.author}</strong></span>
          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {fmt(post.date)}</span>
          {post.read && <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.read} min read</span>}
        </div>

        <div className="mt-8 static-content space-y-4">
          {post.body.split(/\n\n+/).map((para, i) => (
            <p key={i}>{para.trim()}</p>
          ))}
        </div>

        <hr className="my-10" />

        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to all posts
        </Link>
      </article>

      {related.length > 0 && (
        <section className="container max-w-3xl mt-12 mb-16">
          <h2 className="text-xl font-display font-bold mb-4">Keep reading</h2>
          <ul className="grid sm:grid-cols-3 gap-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/blog/${r.slug}`}
                  className="block rounded-xl border bg-card p-4 transition hover:border-primary/40"
                >
                  <h3 className="text-sm font-semibold leading-snug line-clamp-2">{r.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{r.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
