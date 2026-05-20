'use client';

import * as React from 'react';
import { Download, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { downloadBlob } from '@/lib/utils';

const types = [
  { value: 'code128', label: 'CODE 128' },
  { value: 'ean13', label: 'EAN-13' },
  { value: 'ean8', label: 'EAN-8' },
  { value: 'upca', label: 'UPC-A' },
  { value: 'code39', label: 'CODE 39' },
  { value: 'itf14', label: 'ITF-14' }
];

export function BarcodeGenerator() {
  const [text, setText] = React.useState('GOLU-12345');
  const [type, setType] = React.useState('code128');
  const [scale, setScale] = React.useState(3);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    const run = async () => {
      setError(null);
      try {
        const bwip = await import('bwip-js');
        if (!canvasRef.current || cancelled) return;
        bwip.default.toCanvas(canvasRef.current, {
          bcid: type,
          text: text || ' ',
          scale,
          height: 12,
          includetext: true,
          textxalign: 'center'
        });
      } catch (e: any) {
        setError(e?.message ?? 'Could not render barcode for this input.');
      }
    };
    run();
    return () => { cancelled = true; };
  }, [text, type, scale]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    canvasRef.current.toBlob((blob) => {
      if (blob) downloadBlob(blob, `barcode-${type}.png`);
    }, 'image/png');
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Data</Label>
          <Input value={text} onChange={(e) => setText(e.target.value)} className="mt-1.5" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">Type</Label>
            <select
              className="mt-1.5 h-10 w-full rounded-md border bg-background px-3 text-sm"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              {types.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">Scale</Label>
            <Input type="number" min={1} max={6} value={scale} onChange={(e) => setScale(Number(e.target.value))} className="mt-1.5" />
          </div>
        </div>
        <Button variant="gradient" onClick={handleDownload} className="w-full">
          <Download className="h-4 w-4" /> Download PNG
        </Button>
        {error && (
          <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
      <div className="rounded-xl border bg-card p-6 grid place-items-center min-h-[280px]">
        <canvas ref={canvasRef} className="max-w-full" />
        {!text && <div className="text-muted-foreground text-sm flex items-center gap-2"><Sparkles className="h-4 w-4" /> Enter data to preview</div>}
      </div>
    </div>
  );
}
