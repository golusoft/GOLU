'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import { GenericProcessor } from './generic-processor';
import { ComingSoon } from './coming-soon';
import { Skeleton } from '@/components/ui/skeleton';
import type { ToolConfig } from '@/lib/types';

const QrGenerator = dynamic(() => import('./qr-generator').then((m) => m.QrGenerator), {
  ssr: false,
  loading: () => <Skeleton className="h-96 w-full" />
});
const BarcodeGenerator = dynamic(() => import('./barcode-generator').then((m) => m.BarcodeGenerator), {
  ssr: false,
  loading: () => <Skeleton className="h-96 w-full" />
});
const ColorPickerFromImage = dynamic(() => import('./color-picker-from-image').then((m) => m.ColorPickerFromImage), {
  ssr: false,
  loading: () => <Skeleton className="h-96 w-full" />
});

/**
 * Dispatches to the appropriate UI based on the tool's processor kind.
 * Server-backed processors → GenericProcessor.
 * Pure client tools (QR, barcode, color picker) → custom components.
 * Coming-soon tools → friendly notice with related tools.
 */
export function ToolRunner({ tool }: { tool: ToolConfig }) {
  if (tool.comingSoon) return <ComingSoon tool={tool} />;

  switch (tool.processor) {
    case 'client-qr-generator':
      return <QrGenerator />;
    case 'client-barcode-generator':
      return <BarcodeGenerator />;
    case 'image-color-picker':
      return <ColorPickerFromImage />;
    default:
      return <GenericProcessor tool={tool} />;
  }
}
