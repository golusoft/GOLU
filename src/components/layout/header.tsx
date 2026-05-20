'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { categories } from '@/lib/categories';
import { allTools } from '@/lib/tools';
import { Icon } from '@/components/icon';

const navLinks = [
  { href: '/tools', label: 'All Tools' },
  { href: '/categories', label: 'Categories' },
  { href: '/trending', label: 'Trending' },
  { href: '/blog', label: 'Blog' }
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [megaOpen, setMegaOpen] = React.useState<'image' | 'pdf' | null>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => { setMobileOpen(false); setMegaOpen(null); }, [pathname]);

  const imageCats = categories.filter((c) => c.group === 'image');
  const pdfCats = categories.filter((c) => c.group === 'pdf');

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-all duration-200',
        scrolled
          ? 'bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70 border-border'
          : 'bg-background border-transparent'
      )}
    >
      <div className="container flex h-16 items-center gap-4">
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/30">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            GOLU
          </span>
        </Link>

        {/* desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 ml-4" onMouseLeave={() => setMegaOpen(null)}>
          <button
            type="button"
            onMouseEnter={() => setMegaOpen('image')}
            onClick={() => setMegaOpen(megaOpen === 'image' ? null : 'image')}
            className={cn(
              'px-3 py-2 text-sm font-medium rounded-md hover:bg-accent transition',
              megaOpen === 'image' && 'bg-accent'
            )}
          >
            Image Tools
          </button>
          <button
            type="button"
            onMouseEnter={() => setMegaOpen('pdf')}
            onClick={() => setMegaOpen(megaOpen === 'pdf' ? null : 'pdf')}
            className={cn(
              'px-3 py-2 text-sm font-medium rounded-md hover:bg-accent transition',
              megaOpen === 'pdf' && 'bg-accent'
            )}
          >
            PDF Tools
          </button>
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                'px-3 py-2 text-sm font-medium rounded-md hover:bg-accent transition',
                pathname === l.href && 'text-primary'
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/search"
            className="hidden sm:inline-flex items-center gap-2 rounded-md border bg-background/60 px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent transition w-56"
          >
            <Search className="h-4 w-4" />
            <span>Search 100+ tools…</span>
          </Link>
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* mega menu */}
      {megaOpen && (
        <div
          onMouseEnter={() => setMegaOpen(megaOpen)}
          onMouseLeave={() => setMegaOpen(null)}
          className="hidden lg:block absolute inset-x-0 top-full border-b bg-background shadow-xl animate-fade-in"
        >
          <div className="container grid grid-cols-12 gap-6 py-8">
            <div className="col-span-3">
              <h3 className="font-display font-semibold text-lg mb-3">
                {megaOpen === 'image' ? 'Image Tools' : 'PDF Tools'}
              </h3>
              <p className="text-sm text-muted-foreground">
                {megaOpen === 'image'
                  ? 'Compress, convert, resize, crop, watermark and more.'
                  : 'Merge, split, compress, sign, organize and convert.'}
              </p>
              <Link
                href={megaOpen === 'image' ? '/tools?group=image' : '/tools?group=pdf'}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Browse all →
              </Link>
            </div>
            <div className="col-span-9 grid grid-cols-3 gap-2">
              {(megaOpen === 'image' ? imageCats : pdfCats).map((c) => {
                const tools = allTools.filter((t) => t.category === c.slug).slice(0, 5);
                return (
                  <div key={c.slug} className="rounded-lg p-3 hover:bg-accent/50 transition">
                    <Link href={`/categories/${c.slug}`} className="flex items-center gap-2 font-semibold text-sm">
                      <span className={cn('grid h-7 w-7 place-items-center rounded-md text-white bg-gradient-to-br', c.accent)}>
                        <Icon name={c.icon} className="h-3.5 w-3.5" />
                      </span>
                      {c.shortTitle}
                    </Link>
                    <ul className="mt-2 space-y-1">
                      {tools.map((t) => (
                        <li key={t.slug}>
                          <Link
                            href={`/tools/${t.slug}`}
                            className="text-xs text-muted-foreground hover:text-foreground transition line-clamp-1"
                          >
                            {t.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t bg-background">
          <div className="container py-4 space-y-1">
            <Link
              href="/search"
              className="flex items-center gap-2 rounded-md border bg-background/60 px-3 py-2 text-sm text-muted-foreground"
            >
              <Search className="h-4 w-4" /> Search tools…
            </Link>
            <Link href="/tools?group=image" className="block rounded-md px-3 py-2 text-sm hover:bg-accent">
              Image Tools
            </Link>
            <Link href="/tools?group=pdf" className="block rounded-md px-3 py-2 text-sm hover:bg-accent">
              PDF Tools
            </Link>
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="block rounded-md px-3 py-2 text-sm hover:bg-accent">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
