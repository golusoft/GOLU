'use client';

import * as React from 'react';
import Image from 'next/image';
import { CheckCircle2, Download, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { downloadBlob, formatBytes } from '@/lib/utils';

export interface DownloadItem {
  blob: Blob;
  filename: string;
  /** Optional preview URL if it's an image */
  preview?: string;
  /** Original size before processing (bytes) */
  originalBytes?: number;
}

interface DownloadSectionProps {
  items: DownloadItem[];
  onReset?: () => void;
}

export function DownloadSection({ items, onReset }: DownloadSectionProps) {
  const totalBefore = items.reduce((s, i) => s + (i.originalBytes ?? 0), 0);
  const totalAfter = items.reduce((s, i) => s + i.blob.size, 0);
  const savings = totalBefore > 0 ? Math.max(0, Math.round(((totalBefore - totalAfter) / totalBefore) * 100)) : null;

  return (
    <div className="rounded-xl border bg-card p-6 animate-fade-in">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-semibold">Done!</h3>
          <p className="text-sm text-muted-foreground">
            {items.length} file{items.length > 1 ? 's' : ''} ready to download
            {savings !== null && totalBefore > 0 && ` — saved ${savings}%`}
          </p>
        </div>
        {onReset && (
          <Button variant="outline" size="sm" onClick={onReset}>
            <RefreshCcw className="h-4 w-4" /> Start over
          </Button>
        )}
      </div>

      <div className="mt-4 space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-3 rounded-lg border bg-background p-3">
            {item.preview ? (
              <div className="relative h-12 w-12 overflow-hidden rounded-md">
                <Image src={item.preview} alt={item.filename} fill className="object-cover" sizes="48px" unoptimized />
              </div>
            ) : (
              <div className="grid h-12 w-12 place-items-center rounded-md bg-muted">
                <Download className="h-5 w-5 text-muted-foreground" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium line-clamp-1">{item.filename}</p>
              <p className="text-xs text-muted-foreground">
                {formatBytes(item.blob.size)}
                {item.originalBytes && ` · was ${formatBytes(item.originalBytes)}`}
              </p>
            </div>
            <Button size="sm" onClick={() => downloadBlob(item.blob, item.filename)}>
              <Download className="h-4 w-4" /> Download
            </Button>
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <Button
          variant="gradient"
          size="lg"
          className="mt-4 w-full"
          onClick={() => items.forEach((it, idx) => setTimeout(() => downloadBlob(it.blob, it.filename), idx * 200))}
        >
          <Download className="h-4 w-4" /> Download all
        </Button>
      )}
    </div>
  );
}
