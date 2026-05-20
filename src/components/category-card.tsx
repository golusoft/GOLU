import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Icon } from '@/components/icon';
import { cn } from '@/lib/utils';
import type { CategoryConfig } from '@/lib/types';

export function CategoryCard({ category, count, className }: { category: CategoryConfig; count?: number; className?: string }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className={cn(
        'group relative overflow-hidden rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/5',
        className
      )}
    >
      <div className={cn('absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br opacity-10 blur-2xl transition group-hover:opacity-20', category.accent)} />
      <span className={cn('relative grid h-12 w-12 place-items-center rounded-xl text-white shadow-md bg-gradient-to-br', category.accent)}>
        <Icon name={category.icon} className="h-6 w-6" />
      </span>
      <h3 className="relative mt-4 text-lg font-semibold">{category.title}</h3>
      <p className="relative mt-1 text-sm text-muted-foreground line-clamp-2">{category.description}</p>
      <div className="relative mt-4 flex items-center justify-between text-xs font-medium">
        <span className="text-muted-foreground">{count !== undefined ? `${count} tools` : 'Browse'}</span>
        <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
