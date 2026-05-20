import { PDFDocument, StandardFonts, degrees, rgb, PageSizes } from 'pdf-lib';
import sharp from 'sharp';
import { bytesToB64, ProcessorError, safeStem, type ProcessorFn } from './types';

async function loadPdf(file: File) {
  const buf = await file.arrayBuffer();
  return PDFDocument.load(buf, { ignoreEncryption: false }).catch(() => {
    throw new ProcessorError(`Could not read "${file.name}". The PDF may be corrupted or password-protected.`);
  });
}

/** Parse "1-3, 5, 7-9" → [0,1,2,4,6,7,8] (zero-indexed). */
function parsePageList(input: string, totalPages: number): number[] {
  if (!input) return [];
  const out = new Set<number>();
  for (const part of input.split(',').map((s) => s.trim()).filter(Boolean)) {
    const m = part.match(/^(\d+)\s*-\s*(\d+)$/);
    if (m) {
      const a = Math.max(1, Number(m[1]));
      const b = Math.min(totalPages, Number(m[2]));
      if (a > b) throw new ProcessorError(`Invalid range "${part}".`);
      for (let i = a; i <= b; i++) out.add(i - 1);
    } else if (/^\d+$/.test(part)) {
      const n = Number(part);
      if (n < 1 || n > totalPages) throw new ProcessorError(`Page ${n} is out of range (1-${totalPages}).`);
      out.add(n - 1);
    } else {
      throw new ProcessorError(`Could not parse "${part}".`);
    }
  }
  return [...out].sort((a, b) => a - b);
}

const PAGE_SIZES: Record<string, [number, number]> = {
  A4: PageSizes.A4 as [number, number],
  Letter: PageSizes.Letter as [number, number],
  A3: PageSizes.A3 as [number, number],
  A5: PageSizes.A5 as [number, number]
};

export const merge: ProcessorFn = async ({ files }) => {
  if (files.length < 2) throw new ProcessorError('Please upload at least two PDFs to merge.');
  const merged = await PDFDocument.create();
  for (const f of files) {
    const src = await loadPdf(f);
    const pages = await merged.copyPages(src, src.getPageIndices());
    pages.forEach((p) => merged.addPage(p));
  }
  const out = await merged.save();
  return [{ b64: bytesToB64(out), mime: 'application/pdf', filename: 'merged.pdf' }];
};

export const split: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Upload a PDF.');
  const file = files[0];
  const src = await loadPdf(file);
  const total = src.getPageCount();
  const stem = safeStem(file.name);
  const mode = options.mode === 'every' ? 'every' : 'ranges';

  const groups: number[][] = [];
  if (mode === 'every') {
    for (let i = 0; i < total; i++) groups.push([i]);
  } else {
    const ranges = String(options.ranges ?? '').split(',').map((s) => s.trim()).filter(Boolean);
    if (ranges.length === 0) throw new ProcessorError('Specify page ranges, e.g. "1-3, 5".');
    for (const r of ranges) groups.push(parsePageList(r, total));
  }

  const results = [] as Awaited<ReturnType<ProcessorFn>>;
  for (let gi = 0; gi < groups.length; gi++) {
    const out = await PDFDocument.create();
    const copied = await out.copyPages(src, groups[gi]);
    copied.forEach((p) => out.addPage(p));
    const bytes = await out.save();
    const label = mode === 'every' ? `page-${groups[gi][0] + 1}` : `part-${gi + 1}`;
    results.push({ b64: bytesToB64(bytes), mime: 'application/pdf', filename: `${stem}-${label}.pdf`, originalBytes: file.size });
  }
  return results;
};

export const rotate: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Upload a PDF.');
  const angle = Number(options.angle ?? 90);
  if (![90, 180, 270, -90].includes(angle)) throw new ProcessorError('Angle must be 90, 180 or 270.');

  const out = [] as Awaited<ReturnType<ProcessorFn>>;
  for (const f of files) {
    const doc = await loadPdf(f);
    doc.getPages().forEach((p) => p.setRotation(degrees(((p.getRotation().angle + angle) % 360 + 360) % 360)));
    const bytes = await doc.save();
    out.push({ b64: bytesToB64(bytes), mime: 'application/pdf', filename: `${safeStem(f.name)}-rotated.pdf`, originalBytes: f.size });
  }
  return out;
};

export const deletePages: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Upload a PDF.');
  const f = files[0];
  const doc = await loadPdf(f);
  const total = doc.getPageCount();
  const toDelete = parsePageList(String(options.pages ?? ''), total);
  if (toDelete.length === 0) throw new ProcessorError('Specify pages to delete.');
  if (toDelete.length === total) throw new ProcessorError('Cannot delete every page.');
  // Remove from highest index first to preserve indices.
  for (const idx of [...toDelete].sort((a, b) => b - a)) doc.removePage(idx);
  const bytes = await doc.save();
  return [{ b64: bytesToB64(bytes), mime: 'application/pdf', filename: `${safeStem(f.name)}-edited.pdf`, originalBytes: f.size }];
};

export const extractPages: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Upload a PDF.');
  const f = files[0];
  const src = await loadPdf(f);
  const indices = parsePageList(String(options.pages ?? ''), src.getPageCount());
  if (indices.length === 0) throw new ProcessorError('Specify pages to extract.');
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, indices);
  copied.forEach((p) => out.addPage(p));
  const bytes = await out.save();
  return [{ b64: bytesToB64(bytes), mime: 'application/pdf', filename: `${safeStem(f.name)}-extract.pdf`, originalBytes: f.size }];
};

export const organize = extractPages;

export const compress: ProcessorFn = async ({ files }) => {
  if (files.length === 0) throw new ProcessorError('Upload a PDF.');
  // pdf-lib does not recompress embedded images. We can still re-save with
  // object streams to reduce size somewhat. For a full compressor you would
  // route image streams through Sharp.
  const out = [] as Awaited<ReturnType<ProcessorFn>>;
  for (const f of files) {
    const doc = await loadPdf(f);
    const bytes = await doc.save({ useObjectStreams: true });
    out.push({
      b64: bytesToB64(bytes),
      mime: 'application/pdf',
      filename: `${safeStem(f.name)}-compressed.pdf`,
      originalBytes: f.size
    });
  }
  return out;
};

export const watermark: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Upload a PDF.');
  const text = String(options.text ?? '').slice(0, 80);
  if (!text) throw new ProcessorError('Watermark text is required.');
  const opacity = Math.max(0.05, Math.min(1, Number(options.opacity ?? 30) / 100));
  const position = String(options.position ?? 'center');

  const out = [] as Awaited<ReturnType<ProcessorFn>>;
  for (const f of files) {
    const doc = await loadPdf(f);
    const font = await doc.embedFont(StandardFonts.HelveticaBold);
    for (const page of doc.getPages()) {
      const { width, height } = page.getSize();
      const fontSize = Math.max(24, Math.min(width, height) * 0.06);
      const w = font.widthOfTextAtSize(text, fontSize);
      let x = (width - w) / 2; let y = (height - fontSize) / 2;
      if (position.startsWith('top')) y = height - fontSize - 24;
      if (position.startsWith('bottom')) y = 24;
      if (position.endsWith('left')) x = 24;
      if (position.endsWith('right')) x = width - w - 24;
      page.drawText(text, { x, y, size: fontSize, font, color: rgb(0.6, 0.6, 0.6), opacity, rotate: position === 'center' ? degrees(-30) : degrees(0) });
    }
    const bytes = await doc.save();
    out.push({ b64: bytesToB64(bytes), mime: 'application/pdf', filename: `${safeStem(f.name)}-watermarked.pdf`, originalBytes: f.size });
  }
  return out;
};

export const pageNumbering: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Upload a PDF.');
  const format = String(options.format ?? 'Page {n} of {total}');
  const position = String(options.position ?? 'bottom-center');

  const out = [] as Awaited<ReturnType<ProcessorFn>>;
  for (const f of files) {
    const doc = await loadPdf(f);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const total = doc.getPageCount();
    const fontSize = 11;

    doc.getPages().forEach((page, i) => {
      const text = format.replace(/\{n\}/g, String(i + 1)).replace(/\{total\}/g, String(total));
      const { width, height } = page.getSize();
      const w = font.widthOfTextAtSize(text, fontSize);
      let x = (width - w) / 2; let y = 16;
      if (position.startsWith('top')) y = height - 22;
      if (position.endsWith('left')) x = 24;
      if (position.endsWith('right')) x = width - w - 24;
      page.drawText(text, { x, y, size: fontSize, font, color: rgb(0.25, 0.25, 0.28) });
    });

    const bytes = await doc.save();
    out.push({ b64: bytesToB64(bytes), mime: 'application/pdf', filename: `${safeStem(f.name)}-numbered.pdf`, originalBytes: f.size });
  }
  return out;
};

export const metadata: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Upload a PDF.');
  const out = [] as Awaited<ReturnType<ProcessorFn>>;
  for (const f of files) {
    const doc = await loadPdf(f);
    if (options.title !== undefined) doc.setTitle(String(options.title));
    if (options.author !== undefined) doc.setAuthor(String(options.author));
    if (options.subject !== undefined) doc.setSubject(String(options.subject));
    if (options.keywords !== undefined) doc.setKeywords(String(options.keywords).split(',').map((s) => s.trim()));
    doc.setProducer('GOLU Tools');
    doc.setModificationDate(new Date());
    const bytes = await doc.save();
    out.push({ b64: bytesToB64(bytes), mime: 'application/pdf', filename: `${safeStem(f.name)}-meta.pdf`, originalBytes: f.size });
  }
  return out;
};

export const imageToPdf: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Upload at least one image.');
  const pageSize = String(options.pageSize ?? 'A4');
  const orientation = options.orientation === 'landscape' ? 'landscape' : 'portrait';

  const doc = await PDFDocument.create();
  for (const f of files) {
    const buf = Buffer.from(await f.arrayBuffer());
    // Normalise everything to JPG for consistent embedding (handles HEIC, WEBP, etc.).
    const jpg = await sharp(buf).rotate().flatten({ background: { r: 255, g: 255, b: 255 } }).jpeg({ quality: 92 }).toBuffer();
    const meta = await sharp(jpg).metadata();
    const img = await doc.embedJpg(jpg);

    let pageW: number, pageH: number;
    if (pageSize === 'fit') {
      pageW = meta.width ?? 612; pageH = meta.height ?? 792;
    } else {
      const sz = PAGE_SIZES[pageSize] ?? PAGE_SIZES.A4;
      pageW = sz[0]; pageH = sz[1];
      if (orientation === 'landscape') [pageW, pageH] = [pageH, pageW];
    }
    const page = doc.addPage([pageW, pageH]);
    const ratio = Math.min(pageW / img.width, pageH / img.height);
    const w = img.width * ratio; const h = img.height * ratio;
    page.drawImage(img, { x: (pageW - w) / 2, y: (pageH - h) / 2, width: w, height: h });
  }
  const bytes = await doc.save();
  const filename = files.length === 1 ? `${safeStem(files[0].name)}.pdf` : 'images.pdf';
  return [{ b64: bytesToB64(bytes), mime: 'application/pdf', filename }];
};

export const flatten: ProcessorFn = async ({ files }) => {
  if (files.length === 0) throw new ProcessorError('Upload a PDF.');
  const out = [] as Awaited<ReturnType<ProcessorFn>>;
  for (const f of files) {
    const doc = await loadPdf(f);
    const form = doc.getForm();
    try { form.flatten(); } catch { /* no form */ }
    const bytes = await doc.save();
    out.push({ b64: bytesToB64(bytes), mime: 'application/pdf', filename: `${safeStem(f.name)}-flat.pdf`, originalBytes: f.size });
  }
  return out;
};
