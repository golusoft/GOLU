import Link from 'next/link';
import { ArrowRight, Sparkles, Shield, Zap, Smartphone, Globe, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ToolCard } from '@/components/tool-card';
import { CategoryCard } from '@/components/category-card';
import { AdSlot } from '@/components/ads/ad-slot';
import { allTools, getTrendingTools, getToolsByCategory } from '@/lib/tools';
import { categories } from '@/lib/categories';
import { siteConfig } from '@/lib/site';
import { readableNumber } from '@/lib/utils';

export const revalidate = 3600;

export default function HomePage() {
  const trending = getTrendingTools(8);
  const popular = allTools.slice(0, 12);

  const stats = [
    { label: 'Tools', value: readableNumber(allTools.length) },
    { label: 'Files processed', value: '4.2M+' },
    { label: 'Happy users', value: '900K+' },
    { label: 'Avg. uptime', value: '99.99%' }
  ];

  const usps = [
    { icon: Shield, title: 'Private by default', text: 'Files auto-deleted within minutes. Never shared, never used to train models.' },
    { icon: Zap, title: 'Lightning fast', text: 'Built on edge servers and a tuned Sharp + pdf-lib pipeline.' },
    { icon: Smartphone, title: 'Mobile-first', text: 'Works flawlessly on Android, iPhone, iPad and any modern browser.' },
    { icon: Heart, title: '100% free', text: 'No signup. No watermarks. No daily limits. No credit card.' }
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-80" aria-hidden />
        <div className="container relative py-16 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            100+ free tools — no signup required
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl font-display font-bold tracking-tight text-balance">
            Every <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">image</span> &{' '}
            <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">PDF</span> tool you'll ever need.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground text-balance">
            Compress, convert, resize, merge, split and edit your files in seconds. 100% free, mobile-friendly, no watermarks.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/tools">
              <Button variant="gradient" size="xl">
                Browse all tools <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/categories">
              <Button variant="outline" size="xl">By category</Button>
            </Link>
          </div>

          {/* stats */}
          <ul className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <li key={s.label} className="rounded-xl border bg-background/70 px-3 py-4 text-center backdrop-blur-sm">
                <p className="text-2xl font-display font-bold">{s.value}</p>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Trending */}
      <section className="container mt-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold">Trending tools</h2>
            <p className="text-sm text-muted-foreground">What people are using right now.</p>
          </div>
          <Link href="/trending" className="text-sm font-medium text-primary hover:underline">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {trending.map((t) => <ToolCard key={t.slug} tool={t} />)}
        </div>
      </section>

      <section className="container mt-12">
        <AdSlot format="horizontal" slot="home-mid" />
      </section>

      {/* Categories */}
      <section className="container mt-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold">Browse by category</h2>
            <p className="text-sm text-muted-foreground">Pick a category to find the perfect tool for your job.</p>
          </div>
          <Link href="/categories" className="text-sm font-medium text-primary hover:underline">All categories →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} count={getToolsByCategory(c.slug).length} />
          ))}
        </div>
      </section>

      {/* Image vs PDF feature blocks */}
      <section className="container mt-16 grid lg:grid-cols-2 gap-6">
        {(['image', 'pdf'] as const).map((group) => {
          const groupCats = categories.filter((c) => c.group === group);
          const groupTools = allTools.filter((t) => groupCats.some((c) => c.slug === t.category)).slice(0, 6);
          return (
            <div key={group} className="rounded-2xl border bg-card p-6">
              <h3 className="text-xl font-display font-bold capitalize">
                {group === 'image' ? 'Image tools' : 'PDF tools'}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {group === 'image'
                  ? '50+ tools to compress, convert, resize, edit and create images.'
                  : '50+ tools to merge, split, compress, sign and convert PDFs.'}
              </p>
              <div className="mt-4 grid sm:grid-cols-2 gap-2">
                {groupTools.map((t) => <ToolCard key={t.slug} tool={t} variant="compact" />)}
              </div>
              <Link
                href={`/tools?group=${group}`}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                See all {group} tools →
              </Link>
            </div>
          );
        })}
      </section>

      {/* USPs */}
      <section className="container mt-16">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-center">
          Why people pick {siteConfig.name}
        </h2>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {usps.map((u) => (
            <div key={u.title} className="rounded-2xl border bg-card p-5">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <u.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 font-semibold">{u.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{u.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular tools */}
      <section className="container mt-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold">Popular today</h2>
            <p className="text-sm text-muted-foreground">A quick look at the most-used tools.</p>
          </div>
          <Link href="/tools" className="text-sm font-medium text-primary hover:underline">Show all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {popular.map((t) => <ToolCard key={t.slug} tool={t} />)}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container my-20">
        <div className="rounded-3xl border bg-gradient-to-br from-blue-600 via-violet-600 to-fuchsia-600 p-8 md:p-12 text-white text-center shadow-xl shadow-blue-600/20">
          <Globe className="mx-auto h-10 w-10 opacity-80" />
          <h2 className="mt-3 text-3xl md:text-4xl font-display font-bold">
            Built for the next billion creators.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            One destination for every image and PDF chore. Free, private and fast — forever.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/tools">
              <Button size="xl" className="bg-white text-foreground hover:bg-white/90">Explore tools</Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="xl" className="border-white/40 text-white hover:bg-white/10">Our mission</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
