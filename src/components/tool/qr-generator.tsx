'use client';

import * as React from 'react';
import QRCode from 'qrcode';
import { Download, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { downloadBlob } from '@/lib/utils';

export function QrGenerator() {
  const [text, setText] = React.useState('https://golu.tools');
  const [size, setSize] = React.useState(512);
  const [dark, setDark] = React.useState('#000000');
  const [light, setLight] = React.useState('#ffffff');
  const [ecc, setEcc] = React.useState<'L' | 'M' | 'Q' | 'H'>('M');
  const [dataUrl, setDataUrl] = React.useState<string>('');

  React.useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        const url = await QRCode.toDataURL(text || ' ', {
          errorCorrectionLevel: ecc,
          width: size,
          margin: 2,
          color: { dark, light }
        });
        if (!cancelled) setDataUrl(url);
      } catch {
        // ignore — invalid input
      }
    };
    run();
    return () => { cancelled = true; };
  }, [text, size, dark, light, ecc]);

  const handleDownload = async (format: 'png' | 'svg') => {
    if (format === 'png') {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      downloadBlob(blob, 'qr-code.png');
    } else {
      const svg = await QRCode.toString(text || ' ', {
        type: 'svg',
        errorCorrectionLevel: ecc,
        width: size,
        margin: 2,
        color: { dark, light }
      });
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      downloadBlob(blob, 'qr-code.svg');
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Text or URL</Label>
          <Input value={text} onChange={(e) => setText(e.target.value)} className="mt-1.5" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">Size (px)</Label>
            <Input type="number" min={128} max={2048} value={size} onChange={(e) => setSize(Number(e.target.value))} className="mt-1.5" />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">Error correction</Label>
            <select
              className="mt-1.5 h-10 w-full rounded-md border bg-background px-3 text-sm"
              value={ecc}
              onChange={(e) => setEcc(e.target.value as any)}
            >
              <option value="L">Low (~7%)</option>
              <option value="M">Medium (~15%)</option>
              <option value="Q">Quartile (~25%)</option>
              <option value="H">High (~30%)</option>
            </select>
          </div>
          <div>
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">Foreground</Label>
            <input type="color" value={dark} onChange={(e) => setDark(e.target.value)} className="mt-1.5 h-10 w-full rounded-md border bg-background" />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">Background</Label>
            <input type="color" value={light} onChange={(e) => setLight(e.target.value)} className="mt-1.5 h-10 w-full rounded-md border bg-background" />
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="gradient" className="flex-1" onClick={() => handleDownload('png')}>
            <Download className="h-4 w-4" /> PNG
          </Button>
          <Button variant="outline" className="flex-1" onClick={() => handleDownload('svg')}>
            <Download className="h-4 w-4" /> SVG
          </Button>
        </div>
      </div>

      <div className="rounded-xl border bg-card p-6 grid place-items-center min-h-[320px]">
        {dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={dataUrl} alt="QR code preview" className="max-w-full h-auto rounded-md" />
        ) : (
          <div className="text-muted-foreground text-sm flex items-center gap-2">
            <Sparkles className="h-4 w-4" /> Enter text to preview
          </div>
        )}
      </div>
    </div>
  );
}
