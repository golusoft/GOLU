export interface ProcessedFile {
  /** base64-encoded bytes */
  b64: string;
  /** MIME type */
  mime: string;
  /** Output filename */
  filename: string;
  /** Original input bytes (for "saved X%" UI) */
  originalBytes?: number;
}

export interface ProcessorContext {
  files: File[];
  options: Record<string, any>;
}

export type ProcessorFn = (ctx: ProcessorContext) => Promise<ProcessedFile[]>;

export class ProcessorError extends Error {
  status: number;
  constructor(message: string, status = 400) { super(message); this.status = status; }
}

export function bytesToB64(buf: Uint8Array | Buffer): string {
  return Buffer.from(buf).toString('base64');
}

export function changeExt(filename: string, ext: string): string {
  const dot = filename.lastIndexOf('.');
  const stem = dot > 0 ? filename.slice(0, dot) : filename;
  return `${stem}.${ext.replace(/^\./, '')}`;
}

export function safeStem(filename: string): string {
  const dot = filename.lastIndexOf('.');
  const stem = dot > 0 ? filename.slice(0, dot) : filename;
  return stem.replace(/[^a-zA-Z0-9-_]+/g, '_').slice(0, 80) || 'file';
}
