import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronDown, Shield, Zap, ImageOff } from 'lucide-react';
import { allTools, getToolBySlug, getRelatedTools } from '@/lib/tools';
import { getCategory } from '@/lib/categories';
import {
  metadataForTool,
  breadcrumbSchema,
  faqSchema,
  softwareApplicationSchema
} from '@/lib/seo';
import { siteConfig } from '@/lib/site';
import { JsonLd } from '@/components/json-ld';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Icon } from '@/components/icon';
import { ToolCard } from '@/components/tool-card';
import { ToolRunner } from '@/components/tool/tool-runner';
import { AdSlot } from '@/components/ads/ad-slot';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export const dynamicParams = false;

export async function generateStaticParams() {
  return allTools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return metadataForTool(tool);
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const category = getCategory(tool.category)!;
  const related = getRelatedTools(tool, 6);

  const crumbs = [
    { href: '/tools', label: 'Tools' },
    { href: `/categories/${category.slug}`, label: category.shortTitle },
    { href: `/tools/${tool.slug}`, label: tool.title }
  ];

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: category.title, url: `/categories/${category.slug}` },
    { name: tool.title, url: `/tools/${tool.slug}` }
  ];

  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema(tool),
          breadcrumbSchema(breadcrumbItems),
          faqSchema(tool.faqs)
        ]}
      />

      <div className="container py-6">
        <Breadcrumbs items={crumbs} className="mb-4" />
      </div>

      {/* Hero */}
      <section className="container">
        <div className="rounded-3xl border bg-card p-6 md:p-10 gradient-mesh">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
            <span className={cn('grid h-14 w-14 shrink-0 place-items-center rounded-xl text-white shadow-lg bg-gradient-to-br', category.accent)}>
              <Icon name={tool.icon} className="h-7 w-7" />
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="secondary">{category.title}</Badge>
                {tool.trending && <Badge variant="warning">Trending</Badge>}
                {tool.isNew && <Badge variant="success">New</Badge>}
                {tool.comingSoon && <Badge variant="secondary">Coming soon</Badge>}
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-balance">{tool.title}</h1>
              <p className="mt-2 text-muted-foreground text-balance max-w-2xl">{tool.description}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mt-6 grid lg:grid-cols-12 gap-6">
        {/* Tool runner area */}
        <div className="lg:col-span-9 space-y-6">
          <div className="rounded-2xl border bg-card p-5 md:p-6">
            <ToolRunner tool={tool} />
          </div>

          {/* Trust strip */}
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { icon: Shield, title: 'Files auto-deleted', text: 'Every upload is purged within minutes.' },
              { icon: Zap, title: 'Lightning fast', text: 'Processed on edge servers, near you.' },
              { icon: ImageOff, title: 'No watermark', text: 'Output is yours, exactly as expected.' }
            ].map((b) => (
              <div key={b.title} className="flex gap-3 rounded-xl border bg-card p-4">
                <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary">
                  <b.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">{b.title}</p>
                  <p className="text-xs text-muted-foreground">{b.text}</p>
                </div>
              </div>
            ))}
          </div>

          <AdSlot format="in-content" slot="tool-mid" />

          {/* How it works */}
          <section className="rounded-2xl border bg-card p-6">
            <h2 className="text-xl font-display font-bold">How {tool.title} works</h2>
            <ol className="mt-4 grid md:grid-cols-3 gap-4">
              {(tool.steps ?? [
                'Upload your file using the dropzone above.',
                'Adjust the options if you need a specific output.',
                'Click the action button and download the result.'
              ]).map((s, i) => (
                <li key={i} className="rounded-xl border bg-background p-4">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                    {i + 1}
                  </span>
                  <p className="mt-2 text-sm">{s}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQ */}
          {tool.faqs.length > 0 && (
            <section className="rounded-2xl border bg-card p-6">
              <h2 className="text-xl font-display font-bold mb-4">Frequently asked questions</h2>
              <div className="divide-y">
                {tool.faqs.map((f, i) => (
                  <details key={i} className="group py-3 first:pt-0 last:pb-0">
                    <summary className="flex cursor-pointer items-start justify-between gap-4 text-sm font-medium list-none">
                      {f.q}
                      <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-4">
          <AdSlot format="sidebar" slot="tool-sidebar" />

          {related.length > 0 && (
            <div className="rounded-2xl border bg-card p-4">
              <h3 className="text-sm font-semibold mb-3">Related tools</h3>
              <div className="space-y-2">
                {related.map((r) => (
                  <ToolCard key={r.slug} tool={r} variant="compact" />
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border bg-card p-4">
            <h3 className="text-sm font-semibold mb-2">Why use {siteConfig.name}?</h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>• 100% free, forever</li>
              <li>• No signup required</li>
              <li>• No watermarks</li>
              <li>• Works on any device</li>
              <li>• Files deleted automatically</li>
            </ul>
            <Link href="/tools" className="mt-3 inline-block text-xs font-medium text-primary hover:underline">
              Browse all 100+ tools →
            </Link>
          </div>
        </aside>
      </div>

      {/* Bottom strip */}
      <section className="container mt-10">
        <AdSlot format="horizontal" slot="tool-bottom" />
      </section>
    </>
  );
}
