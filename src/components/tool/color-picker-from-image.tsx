'use client';

import * as React from 'react';
import { Pipette, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '@/components/upload/file-dropzone';

interface PickedColor { hex: string; rgb: string; hsl: string; }

function rgbToHex(r: number, g: number, b: number) {
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
}
function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  return `hsl(${Math.round(h)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

export function ColorPickerFromImage() {
  const [src, setSrc] = React.useState<string | null>(null);
  const [picked, setPicked] = React.useState<PickedColor | null>(null);
  const [history, setHistory] = React.useState<PickedColor[]>([]);
  const [copied, setCopied] = React.useState<string | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const onFiles = (files: File[]) => {
    const file = files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setSrc(reader.result as string);
    reader.readAsDataURL(file);
  };

  React.useEffect(() => {
    if (!src || !canvasRef.current) return;
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current!;
      const ctx = canvas.getContext('2d')!;
      const maxW = 800;
      const ratio = img.width > maxW ? maxW / img.width : 1;
      canvas.width = img.width * ratio;
      canvas.height = img.height * ratio;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
    img.src = src;
  }, [src]);

  const onPick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * canvas.width);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * canvas.height);
    const ctx = canvas.getContext('2d')!;
    const [r, g, b] = ctx.getImageData(x, y, 1, 1).data;
    const color: PickedColor = {
      hex: rgbToHex(r, g, b),
      rgb: `rgb(${r}, ${g}, ${b})`,
      hsl: rgbToHsl(r, g, b)
    };
    setPicked(color);
    setHistory((prev) => [color, ...prev.filter((c) => c.hex !== color.hex)].slice(0, 8));
  };

  const copy = async (val: string) => {
    await navigator.clipboard.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(null), 1500);
  };

  if (!src) {
    return (
      <FileDropzone
        accept="image/*"
        onFiles={onFiles}
        title="Drop a photo to pick colors from"
        subtitle="Click anywhere on the image to grab the HEX, RGB and HSL values"
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border bg-card p-2 overflow-hidden">
        <canvas ref={canvasRef} onClick={onPick} className="max-w-full cursor-crosshair" aria-label="Click image to pick a color" />
      </div>
      <div className="flex justify-end">
        <Button variant="outline" size="sm" onClick={() => { setSrc(null); setPicked(null); setHistory([]); }}>
          Choose another image
        </Button>
      </div>

      {picked && (
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-lg border shadow-inner" style={{ backgroundColor: picked.hex }} />
            <div className="grid gap-1.5 flex-1">
              {(['hex', 'rgb', 'hsl'] as const).map((k) => (
                <button
                  key={k}
                  onClick={() => copy(picked[k])}
                  className="flex items-center justify-between rounded-md border bg-background px-3 py-2 text-sm hover:bg-accent transition"
                >
                  <span className="font-mono">{picked[k]}</span>
                  {copied === picked[k] ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4 text-muted-foreground" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Recent picks</p>
          <div className="flex flex-wrap gap-2">
            {history.map((c) => (
              <button
                key={c.hex}
                onClick={() => copy(c.hex)}
                className="flex items-center gap-2 rounded-md border bg-background px-2 py-1.5 text-xs hover:bg-accent"
                title="Copy hex"
              >
                <span className="h-4 w-4 rounded border" style={{ backgroundColor: c.hex }} />
                <span className="font-mono">{c.hex}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {!picked && (
        <p className="text-sm text-muted-foreground flex items-center gap-2">
          <Pipette className="h-4 w-4" /> Click anywhere on the image to pick a color.
        </p>
      )}
    </div>
  );
}
