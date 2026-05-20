import { ToolCard } from '@/components/tool-card';
import type { ToolConfig } from '@/lib/types';
import { Frown } from 'lucide-react';

export function ToolsGrid({ tools }: { tools: ToolConfig[] }) {
  if (tools.length === 0) {
    return (
      <div className="rounded-xl border bg-card p-10 text-center">
        <Frown className="mx-auto h-8 w-8 text-muted-foreground" />
        <p className="mt-3 text-sm font-medium">No tools match this filter.</p>
        <p className="text-xs text-muted-foreground">Try a different category or search.</p>
      </div>
    );
  }
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
      {tools.map((t) => <ToolCard key={t.slug} tool={t} />)}
    </div>
  );
}
