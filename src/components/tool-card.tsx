import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Icon } from '@/components/icon';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { ToolConfig } from '@/lib/types';
import { getCategory } from '@/lib/categories';

interface ToolCardProps {
  tool: ToolConfig;
  className?: string;
  variant?: 'default' | 'compact';
}

export function ToolCard({ tool, className, variant = 'default' }: ToolCardProps) {
  const cat = getCategory(tool.category);
  const accent = cat?.accent ?? 'from-blue-500 to-violet-500';

  if (variant === 'compact') {
    return (
      <Link
        href={`/tools/${tool.slug}`}
        className={cn(
          'group relative flex items-center gap-3 rounded-lg border bg-card p-3 transition-all hover:border-primary/40 hover:shadow-sm',
          className
        )}
      >
        <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-md text-white bg-gradient-to-br', accent)}>
          <Icon name={tool.icon} className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium leading-tight line-clamp-1">{tool.title}</p>
          <p className="text-xs text-muted-foreground line-clamp-1">{tool.tagline}</p>
        </div>
        <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </Link>
    );
  }

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className={cn(
        'group relative flex flex-col rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className={cn('grid h-11 w-11 place-items-center rounded-lg text-white shadow-sm bg-gradient-to-br', accent)}>
          <Icon name={tool.icon} className="h-5 w-5" />
        </span>
        <div className="flex gap-1">
          {tool.trending && <Badge variant="warning">Trending</Badge>}
          {tool.isNew && <Badge variant="success">New</Badge>}
          {tool.comingSoon && <Badge variant="secondary">Soon</Badge>}
        </div>
      </div>
      <h3 className="text-base font-semibold leading-tight line-clamp-1">{tool.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground line-clamp-2 flex-1">{tool.tagline}</p>
      <div className="mt-3 flex items-center text-xs font-medium text-primary">
        Open tool
        <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
