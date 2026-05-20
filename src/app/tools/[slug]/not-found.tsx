import Link from 'next/link';
import { SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ToolNotFound() {
  return (
    <div className="container py-24 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-muted">
        <SearchX className="h-7 w-7 text-muted-foreground" />
      </div>
      <h1 className="mt-4 text-2xl font-display font-bold">Tool not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        We could not find this tool. It may have been renamed or moved.
      </p>
      <div className="mt-6 flex justify-center gap-2">
        <Link href="/tools"><Button>Browse all tools</Button></Link>
        <Link href="/search"><Button variant="outline">Search</Button></Link>
      </div>
    </div>
  );
}
