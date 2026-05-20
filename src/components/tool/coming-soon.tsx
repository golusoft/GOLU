import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolConfig } from '@/lib/types';
import { getRelatedTools } from '@/lib/tools';

export function ComingSoon({ tool }: { tool: ToolConfig }) {
  const related = getRelatedTools(tool, 6);
  return (
    <div className="rounded-xl border bg-card p-8 text-center">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
        <Clock className="h-6 w-6" />
      </div>
      <h2 className="mt-4 text-xl font-semibold">{tool.title} is launching soon</h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
        We're polishing this tool to make sure it works flawlessly on every browser and device. In the meantime, try one of these closely related tools:
      </p>

      {related.length > 0 && (
        <div className="mt-6 grid sm:grid-cols-2 gap-2 max-w-xl mx-auto">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/tools/${r.slug}`}
              className="flex items-center justify-between rounded-md border bg-background px-3 py-2 text-sm hover:bg-accent transition"
            >
              <span className="text-left line-clamp-1">{r.title}</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      )}

      <div className="mt-6">
        <Link href="/tools">
          <Button variant="outline">Browse all tools</Button>
        </Link>
      </div>
    </div>
  );
}
