import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Crumb { href: string; label: string; }

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('text-sm', className)}>
      <ol className="flex items-center flex-wrap gap-1.5 text-muted-foreground">
        <li>
          <Link href="/" className="inline-flex items-center hover:text-foreground" aria-label="Home">
            <Home className="h-3.5 w-3.5" />
          </Link>
        </li>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.href} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5" />
              {last ? (
                <span aria-current="page" className="text-foreground font-medium">{c.label}</span>
              ) : (
                <Link href={c.href} className="hover:text-foreground line-clamp-1">{c.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
