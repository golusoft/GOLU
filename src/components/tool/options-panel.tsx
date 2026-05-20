'use client';

import * as React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { ToolConfig } from '@/lib/types';

export type OptionValue = string | number | boolean;
export type OptionsState = Record<string, OptionValue>;

interface OptionsPanelProps {
  tool: ToolConfig;
  values: OptionsState;
  onChange: (next: OptionsState) => void;
  className?: string;
}

/** Lightweight controlled input row */
function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs uppercase tracking-wide text-muted-foreground">{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

/**
 * Renders the right options form for a tool's processor kind. Falls back to
 * "no options" when nothing is configurable.
 */
export function OptionsPanel({ tool, values, onChange, className }: OptionsPanelProps) {
  const set = (k: string, v: OptionValue) => onChange({ ...values, [k]: v });
  const num = (k: string) => Number(values[k] ?? 0);
  const str = (k: string) => String(values[k] ?? '');

  const presetButtons = tool.presets && (
    <div className="flex flex-wrap gap-2">
      {tool.presets.map((p) => (
        <button
          key={p.label}
          type="button"
          className="rounded-md border bg-background px-3 py-1.5 text-xs font-medium hover:bg-accent transition"
          onClick={() => onChange({ ...values, ...p.values })}
        >
          {p.label}
        </button>
      ))}
    </div>
  );

  let body: React.ReactNode = null;

  switch (tool.processor) {
    case 'image-compress-target-kb':
      body = (
        <Row label="Target size (KB)" hint="We'll get as close to this as possible without going over.">
          <Input type="number" min={1} max={5120} value={num('targetKb')} onChange={(e) => set('targetKb', Number(e.target.value))} />
        </Row>
      );
      break;

    case 'image-compress-quality':
      body = (
        <Row label="Quality (1-100)" hint="Lower means smaller files. 75-85 is a good default.">
          <Input type="range" min={1} max={100} value={num('quality')} onChange={(e) => set('quality', Number(e.target.value))} />
          <div className="text-xs text-muted-foreground">{num('quality')}</div>
        </Row>
      );
      break;

    case 'image-bulk-compress':
      body = (
        <Row label="Quality (1-100)">
          <Input type="range" min={1} max={100} value={num('quality')} onChange={(e) => set('quality', Number(e.target.value))} />
        </Row>
      );
      break;

    case 'image-resize':
      body = (
        <div className="grid grid-cols-2 gap-3">
          <Row label="Width (px)">
            <Input type="number" min={1} value={num('width')} onChange={(e) => set('width', Number(e.target.value))} />
          </Row>
          <Row label="Height (px)">
            <Input type="number" min={1} value={num('height')} onChange={(e) => set('height', Number(e.target.value))} />
          </Row>
          <Row label="Fit mode">
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={str('fit') || 'inside'}
              onChange={(e) => set('fit', e.target.value)}
            >
              <option value="inside">Inside (keep aspect)</option>
              <option value="cover">Cover (crop)</option>
              <option value="fill">Fill (stretch)</option>
            </select>
          </Row>
        </div>
      );
      break;

    case 'image-resize-preset':
      body = (
        <div className="space-y-3">
          {presetButtons}
          <div className="grid grid-cols-2 gap-3">
            <Row label="Width (px)">
              <Input type="number" min={1} value={num('widthPx')} onChange={(e) => set('widthPx', Number(e.target.value))} />
            </Row>
            <Row label="Height (px)">
              <Input type="number" min={1} value={num('heightPx')} onChange={(e) => set('heightPx', Number(e.target.value))} />
            </Row>
          </div>
          {('targetKb' in (tool.defaults ?? {})) && (
            <Row label="Target size (KB)" hint="Optional. Leave 0 to skip size targeting.">
              <Input type="number" min={0} value={num('targetKb')} onChange={(e) => set('targetKb', Number(e.target.value))} />
            </Row>
          )}
        </div>
      );
      break;

    case 'image-crop':
      body = (
        <div className="grid grid-cols-2 gap-3">
          <Row label="Left (px)"><Input type="number" min={0} value={num('left')} onChange={(e) => set('left', Number(e.target.value))} /></Row>
          <Row label="Top (px)"><Input type="number" min={0} value={num('top')} onChange={(e) => set('top', Number(e.target.value))} /></Row>
          <Row label="Width (px)"><Input type="number" min={1} value={num('width')} onChange={(e) => set('width', Number(e.target.value))} /></Row>
          <Row label="Height (px)"><Input type="number" min={1} value={num('height')} onChange={(e) => set('height', Number(e.target.value))} /></Row>
        </div>
      );
      break;

    case 'image-rotate':
    case 'pdf-rotate':
      body = (
        <Row label="Rotation angle">
          <select
            className="h-10 rounded-md border bg-background px-3 text-sm"
            value={String(num('angle') || 90)}
            onChange={(e) => set('angle', Number(e.target.value))}
          >
            <option value="90">90° clockwise</option>
            <option value="180">180°</option>
            <option value="270">270° clockwise</option>
            <option value="-90">90° counter-clockwise</option>
          </select>
        </Row>
      );
      break;

    case 'image-format-convert':
      body = (
        <Row label="Output format">
          <select
            className="h-10 rounded-md border bg-background px-3 text-sm"
            value={str('format') || 'png'}
            onChange={(e) => set('format', e.target.value)}
          >
            <option value="jpeg">JPG / JPEG</option>
            <option value="png">PNG</option>
            <option value="webp">WEBP</option>
            <option value="avif">AVIF</option>
          </select>
        </Row>
      );
      break;

    case 'image-to-pdf':
      body = (
        <div className="grid grid-cols-2 gap-3">
          <Row label="Page size">
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={str('pageSize') || 'A4'}
              onChange={(e) => set('pageSize', e.target.value)}
            >
              <option value="A4">A4</option>
              <option value="Letter">Letter</option>
              <option value="A3">A3</option>
              <option value="A5">A5</option>
              <option value="fit">Fit to image</option>
            </select>
          </Row>
          <Row label="Orientation">
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={str('orientation') || 'portrait'}
              onChange={(e) => set('orientation', e.target.value)}
            >
              <option value="portrait">Portrait</option>
              <option value="landscape">Landscape</option>
            </select>
          </Row>
        </div>
      );
      break;

    case 'image-watermark':
    case 'pdf-watermark':
      body = (
        <div className="space-y-3">
          <Row label="Text">
            <Input value={str('text')} onChange={(e) => set('text', e.target.value)} placeholder="© Your name" />
          </Row>
          <div className="grid grid-cols-2 gap-3">
            <Row label="Opacity (%)">
              <Input type="number" min={5} max={100} value={num('opacity')} onChange={(e) => set('opacity', Number(e.target.value))} />
            </Row>
            <Row label="Position">
              <select
                className="h-10 rounded-md border bg-background px-3 text-sm"
                value={str('position') || 'bottom-right'}
                onChange={(e) => set('position', e.target.value)}
              >
                <option value="center">Center</option>
                <option value="top-left">Top left</option>
                <option value="top-right">Top right</option>
                <option value="bottom-left">Bottom left</option>
                <option value="bottom-right">Bottom right</option>
              </select>
            </Row>
          </div>
        </div>
      );
      break;

    case 'image-blur':
      body = (
        <Row label="Blur radius">
          <Input type="range" min={1} max={40} value={num('radius')} onChange={(e) => set('radius', Number(e.target.value))} />
          <div className="text-xs text-muted-foreground">{num('radius')}px</div>
        </Row>
      );
      break;

    case 'image-sharpen':
      body = (
        <Row label="Sharpen sigma">
          <Input type="range" min={0.3} max={5} step={0.1} value={num('sigma')} onChange={(e) => set('sigma', Number(e.target.value))} />
          <div className="text-xs text-muted-foreground">{num('sigma')}</div>
        </Row>
      );
      break;

    case 'image-dpi':
      body = (
        <Row label="DPI / PPI">
          <select
            className="h-10 rounded-md border bg-background px-3 text-sm"
            value={String(num('dpi') || 300)}
            onChange={(e) => set('dpi', Number(e.target.value))}
          >
            <option value="72">72 — web</option>
            <option value="150">150</option>
            <option value="300">300 — print</option>
            <option value="600">600 — high quality print</option>
          </select>
        </Row>
      );
      break;

    case 'image-merge':
      body = (
        <Row label="Direction">
          <select
            className="h-10 rounded-md border bg-background px-3 text-sm"
            value={str('direction') || 'horizontal'}
            onChange={(e) => set('direction', e.target.value)}
          >
            <option value="horizontal">Horizontal (side-by-side)</option>
            <option value="vertical">Vertical (stacked)</option>
          </select>
        </Row>
      );
      break;

    case 'image-split':
      body = (
        <div className="grid grid-cols-2 gap-3">
          <Row label="Rows"><Input type="number" min={1} max={10} value={num('rows')} onChange={(e) => set('rows', Number(e.target.value))} /></Row>
          <Row label="Columns"><Input type="number" min={1} max={10} value={num('cols')} onChange={(e) => set('cols', Number(e.target.value))} /></Row>
        </div>
      );
      break;

    case 'image-collage':
      body = (
        <div className="grid grid-cols-2 gap-3">
          <Row label="Columns"><Input type="number" min={1} max={6} value={num('columns')} onChange={(e) => set('columns', Number(e.target.value))} /></Row>
          <Row label="Gap (px)"><Input type="number" min={0} max={50} value={num('gap')} onChange={(e) => set('gap', Number(e.target.value))} /></Row>
        </div>
      );
      break;

    case 'pdf-split':
      body = (
        <div className="space-y-3">
          <Row label="Mode">
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={str('mode') || 'ranges'}
              onChange={(e) => set('mode', e.target.value)}
            >
              <option value="ranges">By page ranges</option>
              <option value="every">Extract every page</option>
            </select>
          </Row>
          {str('mode') === 'ranges' && (
            <Row label="Page ranges" hint="e.g. 1-3, 5, 7-9">
              <Input value={str('ranges')} onChange={(e) => set('ranges', e.target.value)} placeholder="1-3, 5, 7-9" />
            </Row>
          )}
        </div>
      );
      break;

    case 'pdf-delete-pages':
      body = (
        <Row label="Pages to delete" hint="e.g. 2, 4-6">
          <Input value={str('pages')} onChange={(e) => set('pages', e.target.value)} placeholder="2, 4-6" />
        </Row>
      );
      break;

    case 'pdf-extract-pages':
      body = (
        <Row label="Pages to extract" hint="e.g. 1, 3-5">
          <Input value={str('pages')} onChange={(e) => set('pages', e.target.value)} placeholder="1, 3-5" />
        </Row>
      );
      break;

    case 'pdf-compress':
      body = (
        <Row label="Compression level">
          <select
            className="h-10 rounded-md border bg-background px-3 text-sm"
            value={str('quality') || 'medium'}
            onChange={(e) => set('quality', e.target.value)}
          >
            <option value="low">Low (max compression)</option>
            <option value="medium">Medium (recommended)</option>
            <option value="high">High (least loss)</option>
          </select>
        </Row>
      );
      break;

    case 'pdf-to-image':
      body = (
        <div className="grid grid-cols-2 gap-3">
          <Row label="Format">
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={str('format') || 'jpeg'}
              onChange={(e) => set('format', e.target.value)}
            >
              <option value="jpeg">JPG</option>
              <option value="png">PNG</option>
            </select>
          </Row>
          <Row label="DPI">
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={String(num('dpi') || 150)}
              onChange={(e) => set('dpi', Number(e.target.value))}
            >
              <option value="72">72</option>
              <option value="96">96</option>
              <option value="150">150</option>
              <option value="300">300</option>
            </select>
          </Row>
        </div>
      );
      break;

    case 'pdf-page-numbering':
      body = (
        <div className="space-y-3">
          <Row label="Format" hint="Use {n} for page number and {total} for total pages.">
            <Input value={str('format')} onChange={(e) => set('format', e.target.value)} placeholder="Page {n} of {total}" />
          </Row>
          <Row label="Position">
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={str('position') || 'bottom-center'}
              onChange={(e) => set('position', e.target.value)}
            >
              <option value="top-left">Top left</option>
              <option value="top-center">Top center</option>
              <option value="top-right">Top right</option>
              <option value="bottom-left">Bottom left</option>
              <option value="bottom-center">Bottom center</option>
              <option value="bottom-right">Bottom right</option>
            </select>
          </Row>
        </div>
      );
      break;

    case 'pdf-metadata':
      body = (
        <div className="space-y-3">
          <Row label="Title"><Input value={str('title')} onChange={(e) => set('title', e.target.value)} /></Row>
          <Row label="Author"><Input value={str('author')} onChange={(e) => set('author', e.target.value)} /></Row>
          <Row label="Subject"><Input value={str('subject')} onChange={(e) => set('subject', e.target.value)} /></Row>
          <Row label="Keywords"><Input value={str('keywords')} onChange={(e) => set('keywords', e.target.value)} /></Row>
        </div>
      );
      break;

    default:
      body = null;
  }

  if (!body && !presetButtons) return null;

  return (
    <div className={cn('rounded-xl border bg-card p-5 space-y-4', className)}>
      <h3 className="text-sm font-semibold">Options</h3>
      {body}
    </div>
  );
}
