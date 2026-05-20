'use client';

import { Loader2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export function ProcessingState({ progress, label = 'Processing your file…' }: { progress?: number; label?: string }) {
  return (
    <div className="rounded-xl border bg-card p-6 text-center">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
      <p className="mt-3 text-sm font-medium">{label}</p>
      <p className="text-xs text-muted-foreground">This usually takes a few seconds.</p>
      {typeof progress === 'number' && <Progress value={progress} className="mt-4 max-w-sm mx-auto" />}
    </div>
  );
}
