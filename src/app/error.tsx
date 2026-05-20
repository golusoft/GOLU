'use client';

import * as React from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    if (process.env.NODE_ENV !== 'production') console.error(error);
  }, [error]);

  return (
    <div className="container py-24 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <h1 className="mt-4 text-3xl md:text-4xl font-display font-bold">Something went wrong</h1>
      <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
        We hit a snag. Try again, and if it keeps happening let us know on the contact page.
      </p>
      {error.digest && (
        <p className="mt-2 text-xs text-muted-foreground">Reference: <code className="rounded bg-muted px-1.5 py-0.5">{error.digest}</code></p>
      )}
      <div className="mt-6 flex justify-center gap-2">
        <Button onClick={reset}>
          <RotateCcw className="h-4 w-4" /> Try again
        </Button>
        <Link href="/"><Button variant="outline">Back to home</Button></Link>
      </div>
    </div>
  );
}
