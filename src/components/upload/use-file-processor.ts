'use client';

import * as React from 'react';
import { useToast } from '@/components/ui/toast';
import type { DownloadItem } from './download-section';

export type ProcessorStatus = 'idle' | 'uploading' | 'processing' | 'done' | 'error';

interface UseFileProcessorOptions {
  /** Backend processor key (matches ProcessorKind in types.ts) */
  processor: string;
  /** Default options forwarded to the API */
  defaults?: Record<string, string | number | boolean>;
  /** Toast / message label for success */
  successMessage?: string;
}

export function useFileProcessor({ processor, defaults, successMessage }: UseFileProcessorOptions) {
  const toast = useToast();
  const [files, setFiles] = React.useState<File[]>([]);
  const [status, setStatus] = React.useState<ProcessorStatus>('idle');
  const [progress, setProgress] = React.useState(0);
  const [results, setResults] = React.useState<DownloadItem[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  const reset = React.useCallback(() => {
    setFiles([]);
    setResults([]);
    setStatus('idle');
    setProgress(0);
    setError(null);
  }, []);

  const removeAt = React.useCallback((idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  const submit = React.useCallback(
    async (overrides?: Record<string, string | number | boolean>) => {
      if (files.length === 0) return;
      setError(null);
      setStatus('uploading');
      setProgress(10);

      try {
        const fd = new FormData();
        for (const f of files) fd.append('files', f, f.name);
        const opts = { ...(defaults ?? {}), ...(overrides ?? {}) };
        fd.append('options', JSON.stringify(opts));

        // Simulated progressive feedback for UX while the server processes.
        const tick = window.setInterval(() => {
          setProgress((p) => (p < 85 ? p + 6 : p));
        }, 220);

        setStatus('processing');
        const res = await fetch(`/api/process/${encodeURIComponent(processor)}`, {
          method: 'POST',
          body: fd
        });
        window.clearInterval(tick);

        if (!res.ok) {
          let msg = `Server returned ${res.status}`;
          try {
            const body = await res.json();
            if (body?.error) msg = String(body.error);
          } catch {
            try { msg = (await res.text()) || msg; } catch { /* ignore */ }
          }
          throw new Error(msg);
        }

        // The API returns a multipart-like JSON envelope describing results.
        const ctype = res.headers.get('content-type') || '';
        const items: DownloadItem[] = [];

        if (ctype.includes('application/json')) {
          const payload = await res.json();
          if (!Array.isArray(payload?.results)) throw new Error('Invalid response from server');
          for (const r of payload.results) {
            const data = Uint8Array.from(atob(r.b64), (c) => c.charCodeAt(0));
            const blob = new Blob([data], { type: r.mime || 'application/octet-stream' });
            const item: DownloadItem = {
              blob,
              filename: r.filename || 'output',
              originalBytes: r.originalBytes
            };
            if ((r.mime || '').startsWith('image/')) item.preview = URL.createObjectURL(blob);
            items.push(item);
          }
        } else {
          // Single binary fallback
          const blob = await res.blob();
          const filename = (res.headers.get('content-disposition') || '').match(/filename="?([^"]+)"?/i)?.[1] ?? 'output';
          items.push({ blob, filename });
        }

        setResults(items);
        setProgress(100);
        setStatus('done');
        toast.push({ type: 'success', title: 'Success', description: successMessage ?? 'Your file is ready.' });
      } catch (e: any) {
        setStatus('error');
        const msg = e?.message ?? 'Something went wrong while processing your file.';
        setError(msg);
        toast.push({ type: 'error', title: 'Processing failed', description: msg });
      }
    },
    [files, processor, defaults, successMessage, toast]
  );

  return {
    files,
    setFiles,
    removeAt,
    status,
    progress,
    results,
    setResults,
    error,
    submit,
    reset
  };
}
