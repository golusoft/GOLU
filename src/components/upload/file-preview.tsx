'use client';

import * as React from 'react';
import Image from 'next/image';
import { FileText, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatBytes } from '@/lib/utils';

interface FilePreviewProps {
  files: File[];
  onRemove?: (index: number) => void;
  onClear?: () => void;
}

interface PreviewItem { file: File; url: string | null; }

export function FilePreview({ files, onRemove, onClear }: FilePreviewProps) {
  const [items, setItems] = React.useState<PreviewItem[]>([]);

  React.useEffect(() => {
    const urls: string[] = [];
    const next: PreviewItem[] = files.map((f) => {
      if (f.type.startsWith('image/')) {
        const url = URL.createObjectURL(f);
        urls.push(url);
        return { file: f, url };
      }
      return { file: f, url: null };
    });
    setItems(next);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [files]);

  if (items.length === 0) return null;

  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium">
          {items.length} file{items.length > 1 ? 's' : ''} selected
        </p>
        {onClear && (
          <Button variant="ghost" size="sm" onClick={onClear}>Clear all</Button>
        )}
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {items.map((item, i) => (
          <li
            key={i}
            className="group relative flex flex-col gap-2 rounded-lg border bg-background p-2"
          >
            <div className="relative aspect-square overflow-hidden rounded-md bg-muted">
              {item.url ? (
                <Image src={item.url} alt={item.file.name} fill className="object-cover" sizes="160px" unoptimized />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <FileText className="h-10 w-10 text-muted-foreground" />
                </div>
              )}
              {onRemove && (
                <button
                  type="button"
                  aria-label="Remove file"
                  onClick={() => onRemove(i)}
                  className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-background/90 text-foreground opacity-0 group-hover:opacity-100 transition shadow"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium line-clamp-1">{item.file.name}</p>
              <p className="text-[11px] text-muted-foreground">{formatBytes(item.file.size)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
