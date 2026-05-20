import Link from 'next/link';
import { SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="container py-24 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-muted">
        <SearchX className="h-7 w-7 text-muted-foreground" />
      </div>
      <h1 className="mt-4 text-3xl md:text-4xl font-display font-bold">Page not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        The page you're looking for doesn't exist or was moved.
      </p>
      <div className="mt-6 flex justify-center gap-2">
        <Link href="/"><Button>Back to home</Button></Link>
        <Link href="/tools"><Button variant="outline">Browse all tools</Button></Link>
      </div>
    </div>
  );
}
