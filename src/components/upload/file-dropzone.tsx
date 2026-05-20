'use client';

import * as React from 'react';
import { UploadCloud, FileUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatBytes } from '@/lib/utils';

export interface FileDropzoneProps {
  accept?: string;
  multiple?: boolean;
  maxBytes?: number;
  onFiles: (files: File[]) => void;
  className?: string;
  /** Title displayed on the dropzone */
  title?: string;
  /** Subtitle hint */
  subtitle?: string;
  disabled?: boolean;
}

export function FileDropzone({
  accept,
  multiple = false,
  maxBytes = 50 * 1024 * 1024,
  onFiles,
  className,
  title = 'Drop your files here',
  subtitle,
  disabled
}: FileDropzoneProps) {
  const [over, setOver] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handle = (list: FileList | null) => {
    setError(null);
    if (!list || list.length === 0) return;
    const arr = Array.from(list);
    if (!multiple && arr.length > 1) arr.splice(1);
    for (const f of arr) {
      if (f.size > maxBytes) {
        setError(`"${f.name}" is ${formatBytes(f.size)} — max allowed is ${formatBytes(maxBytes)}.`);
        return;
      }
    }
    onFiles(arr);
  };

  return (
    <div className={cn('w-full', className)}>
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload files"
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !disabled) inputRef.current?.click();
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          if (disabled) return;
          handle(e.dataTransfer.files);
        }}
        className={cn(
          'group relative flex min-h-[260px] cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-8 text-center transition-all',
          over
            ? 'border-primary bg-primary/5 scale-[1.01]'
            : 'border-border bg-card hover:border-primary/40 hover:bg-accent/30',
          disabled && 'cursor-not-allowed opacity-60'
        )}
      >
        <span
          className={cn(
            'grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/20 transition-transform',
            over && 'scale-110 rotate-3'
          )}
        >
          <UploadCloud className="h-8 w-8" />
        </span>
        <div>
          <p className="text-lg font-semibold">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {subtitle ?? 'or click to browse — max ' + formatBytes(maxBytes)}
          </p>
        </div>
        <button
          type="button"
          tabIndex={-1}
          className="mt-2 inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-semibold text-background hover:opacity-90 transition"
        >
          <FileUp className="h-4 w-4" />
          Choose {multiple ? 'files' : 'file'}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => handle(e.target.files)}
          disabled={disabled}
        />
      </div>
      {error && (
        <p role="alert" className="mt-3 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
