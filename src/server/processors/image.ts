import sharp, { type Sharp, type FormatEnum } from 'sharp';
import { bytesToB64, changeExt, safeStem, ProcessorError, type ProcessorFn } from './types';

const SUPPORTED_INPUT_RE = /^image\/(jpeg|jpg|png|webp|avif|gif|tiff|heic|heif|bmp)$/i;

function ensureImage(file: File) {
  if (!file.type || !SUPPORTED_INPUT_RE.test(file.type)) {
    // Sharp can sniff most formats from the buffer regardless of the
    // browser-supplied MIME type — log but don't reject so that HEIC and
    // exotic types still go through.
  }
}

async function fileToBuffer(f: File) {
  return Buffer.from(await f.arrayBuffer());
}

const MIME_BY_FORMAT: Record<string, string> = {
  jpeg: 'image/jpeg', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp',
  avif: 'image/avif', tiff: 'image/tiff'
};

function pickFormat(opts: any, fallback: keyof FormatEnum = 'jpeg'): keyof FormatEnum {
  const f = String(opts.format ?? fallback).toLowerCase();
  if (f === 'jpg') return 'jpeg';
  if (['jpeg', 'png', 'webp', 'avif', 'tiff'].includes(f)) return f as keyof FormatEnum;
  return fallback;
}

async function encode(img: Sharp, format: keyof FormatEnum, quality: number): Promise<Buffer> {
  switch (format) {
    case 'jpeg': return img.jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer();
    case 'png': {
      // Map quality (1-100) to compressionLevel (0-9). PNG is lossless; smaller
      // quality → palette quantisation for smaller files.
      const level = Math.min(9, Math.max(0, Math.round((100 - quality) / 11)));
      return img.png({ compressionLevel: level, palette: quality < 90, quality }).toBuffer();
    }
    case 'webp': return img.webp({ quality, effort: 4 }).toBuffer();
    case 'avif': return img.avif({ quality, effort: 4 }).toBuffer();
    case 'tiff': return img.tiff({ quality }).toBuffer();
    default: return img.toBuffer();
  }
}

/* -------------------- Compress to target KB -------------------- */

async function compressToTargetKb(buf: Buffer, targetBytes: number, format: keyof FormatEnum = 'jpeg') {
  let q = 85;
  let out = await encode(sharp(buf).rotate(), format, q);
  if (out.byteLength <= targetBytes) return out;

  // 1) Decrease quality stepwise.
  for (q = 80; q >= 20; q -= 5) {
    out = await encode(sharp(buf).rotate(), format, q);
    if (out.byteLength <= targetBytes) return out;
  }

  // 2) Still too big — start downscaling while keeping quality 30.
  const meta = await sharp(buf).metadata();
  let width = meta.width ?? 1024;
  for (let scale = 0.9; scale >= 0.2; scale -= 0.1) {
    const w = Math.max(120, Math.round(width * scale));
    out = await encode(sharp(buf).rotate().resize({ width: w }), format, 30);
    if (out.byteLength <= targetBytes) return out;
  }
  // Best effort — return the smallest we managed.
  return out;
}

/* -------------------- Handlers -------------------- */

export const compressTargetKb: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload at least one image.');
  const targetKb = Number(options.targetKb ?? 100);
  if (!Number.isFinite(targetKb) || targetKb < 1) throw new ProcessorError('Invalid target size.');
  const targetBytes = targetKb * 1024;

  return Promise.all(files.map(async (f) => {
    ensureImage(f);
    const buf = await fileToBuffer(f);
    const format: keyof FormatEnum = f.type.includes('png') ? 'png' : 'jpeg';
    const out = await compressToTargetKb(buf, targetBytes, format);
    return {
      b64: bytesToB64(out),
      mime: MIME_BY_FORMAT[format],
      filename: changeExt(`${safeStem(f.name)}-${targetKb}kb`, format === 'jpeg' ? 'jpg' : format),
      originalBytes: f.size
    };
  }));
};

export const compressQuality: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload at least one image.');
  const quality = Math.max(1, Math.min(100, Number(options.quality ?? 75)));
  const format = pickFormat(options, 'jpeg');

  return Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    const out = await encode(sharp(buf).rotate(), format, quality);
    return {
      b64: bytesToB64(out),
      mime: MIME_BY_FORMAT[format],
      filename: changeExt(`${safeStem(f.name)}-compressed`, format === 'jpeg' ? 'jpg' : format),
      originalBytes: f.size
    };
  }));
};

export const bulkCompress = compressQuality;

export const resize: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload at least one image.');
  const width = Number(options.width ?? 0) || undefined;
  const height = Number(options.height ?? 0) || undefined;
  if (!width && !height) throw new ProcessorError('Provide width or height.');
  const fit = ['inside', 'cover', 'fill', 'contain', 'outside'].includes(options.fit) ? options.fit : 'inside';
  const format = pickFormat(options, 'jpeg');

  return Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    const out = await encode(sharp(buf).rotate().resize({ width, height, fit, withoutEnlargement: false }), format, 90);
    return {
      b64: bytesToB64(out),
      mime: MIME_BY_FORMAT[format],
      filename: changeExt(`${safeStem(f.name)}-resized`, format === 'jpeg' ? 'jpg' : format),
      originalBytes: f.size
    };
  }));
};

export const resizePreset: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload at least one image.');
  let width = Number(options.widthPx ?? 0) || undefined;
  let height = Number(options.heightPx ?? 0) || undefined;

  // cm/inch → px conversion if a unit was specified
  if (options.unit === 'cm' || options.unit === 'inch') {
    const dpi = Number(options.dpi ?? 300);
    const factor = options.unit === 'cm' ? dpi / 2.54 : dpi;
    if (options.width) width = Math.round(Number(options.width) * factor);
    if (options.height) height = Math.round(Number(options.height) * factor);
  }
  if (!width && !height) throw new ProcessorError('Provide a target width or height.');

  const targetKb = Number(options.targetKb ?? 0);

  return Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    const resized = await sharp(buf).rotate().resize({ width, height, fit: 'cover' }).toBuffer();
    let out: Buffer;
    if (targetKb > 0) {
      out = await compressToTargetKb(resized, targetKb * 1024, 'jpeg');
    } else {
      out = await encode(sharp(resized), 'jpeg', 90);
    }
    return {
      b64: bytesToB64(out),
      mime: 'image/jpeg',
      filename: changeExt(`${safeStem(f.name)}-${width ?? ''}x${height ?? ''}`, 'jpg'),
      originalBytes: f.size
    };
  }));
};

export const crop: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload an image.');
  const left = Number(options.left ?? 0);
  const top = Number(options.top ?? 0);
  const width = Number(options.width ?? 0);
  const height = Number(options.height ?? 0);
  if (!width || !height) throw new ProcessorError('Set crop width and height.');

  return Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    const meta = await sharp(buf).metadata();
    const safeLeft = Math.max(0, Math.min(left, (meta.width ?? width) - 1));
    const safeTop = Math.max(0, Math.min(top, (meta.height ?? height) - 1));
    const out = await sharp(buf).rotate().extract({
      left: safeLeft, top: safeTop,
      width: Math.min(width, (meta.width ?? width) - safeLeft),
      height: Math.min(height, (meta.height ?? height) - safeTop)
    }).jpeg({ quality: 92 }).toBuffer();
    return {
      b64: bytesToB64(out),
      mime: 'image/jpeg',
      filename: changeExt(`${safeStem(f.name)}-cropped`, 'jpg'),
      originalBytes: f.size
    };
  }));
};

export const rotate: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload an image.');
  const angle = Number(options.angle ?? 90);

  return Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    const out = await sharp(buf).rotate(angle, { background: { r: 255, g: 255, b: 255, alpha: 0 } }).toBuffer();
    return {
      b64: bytesToB64(out),
      mime: f.type || 'image/png',
      filename: `${safeStem(f.name)}-rotated.png`,
      originalBytes: f.size
    };
  }));
};

export const formatConvert: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload an image.');
  const format = pickFormat(options, 'png');
  const quality = Math.max(1, Math.min(100, Number(options.quality ?? 90)));

  return Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    let img = sharp(buf).rotate();
    // For JPG output, flatten transparency to white.
    if (format === 'jpeg') img = img.flatten({ background: { r: 255, g: 255, b: 255 } });
    const out = await encode(img, format, quality);
    return {
      b64: bytesToB64(out),
      mime: MIME_BY_FORMAT[format],
      filename: changeExt(safeStem(f.name), format === 'jpeg' ? 'jpg' : format),
      originalBytes: f.size
    };
  }));
};

export const watermark: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload an image.');
  const text = String(options.text ?? '').slice(0, 80);
  if (!text) throw new ProcessorError('Watermark text is required.');
  const opacity = Math.max(5, Math.min(100, Number(options.opacity ?? 50))) / 100;
  const position = String(options.position ?? 'bottom-right');

  return Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    const meta = await sharp(buf).metadata();
    const w = meta.width ?? 800;
    const h = meta.height ?? 600;
    const fontSize = Math.max(18, Math.round(Math.min(w, h) * 0.04));
    const textPad = Math.round(fontSize * 0.6);
    const escapedText = text.replace(/[<>&]/g, '');

    const xMap: Record<string, number> = {
      'top-left': textPad, 'top-right': w - textPad, 'bottom-left': textPad,
      'bottom-right': w - textPad, 'center': w / 2, 'top-center': w / 2, 'bottom-center': w / 2
    };
    const yMap: Record<string, number> = {
      'top-left': textPad + fontSize, 'top-right': textPad + fontSize, 'top-center': textPad + fontSize,
      'bottom-left': h - textPad, 'bottom-right': h - textPad, 'bottom-center': h - textPad,
      'center': h / 2 + fontSize / 3
    };
    const anchor: Record<string, string> = {
      'top-left': 'start', 'top-right': 'end', 'bottom-left': 'start', 'bottom-right': 'end',
      'center': 'middle', 'top-center': 'middle', 'bottom-center': 'middle'
    };

    const x = xMap[position] ?? w - textPad;
    const y = yMap[position] ?? h - textPad;

    const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <style>.t{fill:#fff;font-family:system-ui,Arial,sans-serif;font-weight:700;font-size:${fontSize}px;paint-order:stroke;stroke:rgba(0,0,0,.5);stroke-width:${Math.max(2, fontSize / 12)}px}</style>
      <text x="${x}" y="${y}" text-anchor="${anchor[position] ?? 'end'}" class="t" opacity="${opacity}">${escapedText}</text>
    </svg>`;

    const out = await sharp(buf).rotate()
      .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
      .jpeg({ quality: 92 }).toBuffer();
    return {
      b64: bytesToB64(out),
      mime: 'image/jpeg',
      filename: changeExt(`${safeStem(f.name)}-watermarked`, 'jpg'),
      originalBytes: f.size
    };
  }));
};

export const blur: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload an image.');
  const radius = Math.max(0.3, Math.min(40, Number(options.radius ?? 6)));
  return Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    const out = await sharp(buf).rotate().blur(radius).jpeg({ quality: 90 }).toBuffer();
    return {
      b64: bytesToB64(out),
      mime: 'image/jpeg',
      filename: changeExt(`${safeStem(f.name)}-blurred`, 'jpg'),
      originalBytes: f.size
    };
  }));
};

export const sharpen: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload an image.');
  const sigma = Math.max(0.3, Math.min(5, Number(options.sigma ?? 1.5)));
  return Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    const out = await sharp(buf).rotate().sharpen({ sigma }).jpeg({ quality: 92 }).toBuffer();
    return {
      b64: bytesToB64(out),
      mime: 'image/jpeg',
      filename: changeExt(`${safeStem(f.name)}-sharpened`, 'jpg'),
      originalBytes: f.size
    };
  }));
};

export const dpi: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload an image.');
  const targetDpi = Math.max(72, Math.min(1200, Number(options.dpi ?? 300)));
  return Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    const out = await sharp(buf).rotate().withMetadata({ density: targetDpi }).jpeg({ quality: 92 }).toBuffer();
    return {
      b64: bytesToB64(out),
      mime: 'image/jpeg',
      filename: changeExt(`${safeStem(f.name)}-${targetDpi}dpi`, 'jpg'),
      originalBytes: f.size
    };
  }));
};

export const metadata: ProcessorFn = async ({ files }) => {
  if (files.length === 0) throw new ProcessorError('Please upload an image.');
  return Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    const meta = await sharp(buf).metadata();
    const summary = {
      format: meta.format, width: meta.width, height: meta.height,
      space: meta.space, channels: meta.channels, density: meta.density,
      hasAlpha: meta.hasAlpha, orientation: meta.orientation,
      exif: meta.exif ? '(present, binary)' : null,
      icc: meta.icc ? '(present, binary)' : null,
      sizeBytes: f.size
    };
    return {
      b64: bytesToB64(Buffer.from(JSON.stringify(summary, null, 2), 'utf8')),
      mime: 'application/json',
      filename: `${safeStem(f.name)}-metadata.json`,
      originalBytes: f.size
    };
  }));
};

export const merge: ProcessorFn = async ({ files, options }) => {
  if (files.length < 2) throw new ProcessorError('Please upload at least two images.');
  const direction = options.direction === 'vertical' ? 'vertical' : 'horizontal';

  const metas = await Promise.all(files.map(async (f) => {
    const buf = await fileToBuffer(f);
    const m = await sharp(buf).metadata();
    return { buf, w: m.width ?? 0, h: m.height ?? 0 };
  }));

  let totalW: number, totalH: number;
  if (direction === 'horizontal') {
    const h = Math.max(...metas.map((m) => m.h));
    const widths = await Promise.all(metas.map(async (m) => Math.round((m.w / m.h) * h)));
    totalW = widths.reduce((s, w) => s + w, 0); totalH = h;
    const composites = [];
    let x = 0;
    for (let i = 0; i < metas.length; i++) {
      const buf = await sharp(metas[i].buf).resize({ height: h }).toBuffer();
      composites.push({ input: buf, left: x, top: 0 });
      x += widths[i];
    }
    const out = await sharp({ create: { width: totalW, height: totalH, channels: 3, background: '#ffffff' } })
      .composite(composites).jpeg({ quality: 92 }).toBuffer();
    return [{ b64: bytesToB64(out), mime: 'image/jpeg', filename: 'merged.jpg' }];
  } else {
    const w = Math.max(...metas.map((m) => m.w));
    const heights = await Promise.all(metas.map(async (m) => Math.round((m.h / m.w) * w)));
    totalH = heights.reduce((s, h) => s + h, 0); totalW = w;
    const composites = [];
    let y = 0;
    for (let i = 0; i < metas.length; i++) {
      const buf = await sharp(metas[i].buf).resize({ width: w }).toBuffer();
      composites.push({ input: buf, left: 0, top: y });
      y += heights[i];
    }
    const out = await sharp({ create: { width: totalW, height: totalH, channels: 3, background: '#ffffff' } })
      .composite(composites).jpeg({ quality: 92 }).toBuffer();
    return [{ b64: bytesToB64(out), mime: 'image/jpeg', filename: 'merged.jpg' }];
  }
};

export const split: ProcessorFn = async ({ files, options }) => {
  if (files.length === 0) throw new ProcessorError('Please upload an image.');
  const rows = Math.max(1, Math.min(10, Number(options.rows ?? 2)));
  const cols = Math.max(1, Math.min(10, Number(options.cols ?? 2)));
  const out = [] as Awaited<ReturnType<ProcessorFn>>;
  for (const f of files) {
    const buf = await fileToBuffer(f);
    const meta = await sharp(buf).metadata();
    const w = meta.width ?? 0; const h = meta.height ?? 0;
    const tileW = Math.floor(w / cols); const tileH = Math.floor(h / rows);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tile = await sharp(buf).extract({ left: c * tileW, top: r * tileH, width: tileW, height: tileH }).jpeg({ quality: 92 }).toBuffer();
        out.push({
          b64: bytesToB64(tile),
          mime: 'image/jpeg',
          filename: `${safeStem(f.name)}-r${r + 1}c${c + 1}.jpg`,
          originalBytes: f.size
        });
      }
    }
  }
  return out;
};

export const collage: ProcessorFn = async ({ files, options }) => {
  if (files.length < 2) throw new ProcessorError('Please upload at least two images.');
  const cols = Math.max(1, Math.min(6, Number(options.columns ?? 2)));
  const gap = Math.max(0, Math.min(50, Number(options.gap ?? 8)));
  const cellSize = 600;
  const rows = Math.ceil(files.length / cols);
  const totalW = cols * cellSize + (cols - 1) * gap;
  const totalH = rows * cellSize + (rows - 1) * gap;

  const composites = await Promise.all(files.map(async (f, i) => {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const buf = await fileToBuffer(f);
    const tile = await sharp(buf).rotate().resize({ width: cellSize, height: cellSize, fit: 'cover' }).toBuffer();
    return { input: tile, left: c * (cellSize + gap), top: r * (cellSize + gap) };
  }));

  const out = await sharp({ create: { width: totalW, height: totalH, channels: 3, background: '#ffffff' } })
    .composite(composites).jpeg({ quality: 92 }).toBuffer();
  return [{ b64: bytesToB64(out), mime: 'image/jpeg', filename: 'collage.jpg' }];
};
