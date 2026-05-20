import Link from 'next/link';
import { Sparkles, Github, Twitter } from 'lucide-react';
import { categories } from '@/lib/categories';
import { siteConfig } from '@/lib/site';

const productLinks = [
  { href: '/tools', label: 'All Tools' },
  { href: '/categories', label: 'Categories' },
  { href: '/trending', label: 'Trending Tools' },
  { href: '/new', label: 'New Tools' },
  { href: '/blog', label: 'Blog' }
];

const companyLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
  { href: '/support', label: 'Support' },
  { href: '/feedback', label: 'Feedback' },
  { href: '/faq', label: 'FAQ' }
];

const legalLinks = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
  { href: '/disclaimer', label: 'Disclaimer' },
  { href: '/dmca', label: 'DMCA' },
  { href: '/cookies', label: 'Cookie Policy' }
];

export function Footer() {
  const year = new Date().getFullYear();
  const imageCats = categories.filter((c) => c.group === 'image');
  const pdfCats = categories.filter((c) => c.group === 'pdf');

  return (
    <footer className="mt-24 border-t bg-muted/20">
      <div className="container py-12 grid grid-cols-2 md:grid-cols-6 gap-8">
        <div className="col-span-2 md:col-span-2">
          <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            GOLU
          </Link>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            {siteConfig.description}
          </p>
          <div className="mt-4 flex gap-2">
            <a href="https://twitter.com" aria-label="Twitter" className="grid h-9 w-9 place-items-center rounded-md border hover:bg-accent">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="https://github.com" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-md border hover:bg-accent">
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Image Tools</h4>
          <ul className="space-y-2">
            {imageCats.map((c) => (
              <li key={c.slug}>
                <Link href={`/categories/${c.slug}`} className="text-xs text-muted-foreground hover:text-foreground">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">PDF Tools</h4>
          <ul className="space-y-2">
            {pdfCats.map((c) => (
              <li key={c.slug}>
                <Link href={`/categories/${c.slug}`} className="text-xs text-muted-foreground hover:text-foreground">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Product</h4>
          <ul className="space-y-2">
            {productLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-xs text-muted-foreground hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Company</h4>
          <ul className="space-y-2">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-xs text-muted-foreground hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t">
        <div className="container py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
