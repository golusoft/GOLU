import type { CategoryConfig } from './types';

export const categories: CategoryConfig[] = [
  {
    slug: 'compress-image',
    title: 'Compress Image',
    shortTitle: 'Compress',
    description: 'Reduce image file size to KB or by quality without visible loss.',
    icon: 'Minimize2',
    accent: 'from-emerald-500 to-teal-500',
    group: 'image'
  },
  {
    slug: 'resize-image',
    title: 'Resize Image',
    shortTitle: 'Resize',
    description: 'Resize to pixels, cm, presets — passport, SSC, Instagram, YouTube.',
    icon: 'Maximize2',
    accent: 'from-blue-500 to-cyan-500',
    group: 'image'
  },
  {
    slug: 'convert-image',
    title: 'Convert Image',
    shortTitle: 'Convert',
    description: 'JPG, PNG, WEBP, HEIC, PDF — convert between any image formats.',
    icon: 'Repeat',
    accent: 'from-violet-500 to-purple-500',
    group: 'image'
  },
  {
    slug: 'edit-image',
    title: 'Edit Image',
    shortTitle: 'Edit',
    description: 'Crop, rotate, watermark, blur, sharpen, color adjust.',
    icon: 'Pencil',
    accent: 'from-pink-500 to-rose-500',
    group: 'image'
  },
  {
    slug: 'image-utility',
    title: 'Image Utilities',
    shortTitle: 'Utilities',
    description: 'QR codes, barcodes, color picker, metadata, collage and more.',
    icon: 'Sparkles',
    accent: 'from-amber-500 to-orange-500',
    group: 'image'
  },
  {
    slug: 'pdf-organize',
    title: 'Organize PDF',
    shortTitle: 'Organize',
    description: 'Merge, split, reorder, delete and extract pages.',
    icon: 'Layers',
    accent: 'from-red-500 to-orange-500',
    group: 'pdf'
  },
  {
    slug: 'pdf-convert',
    title: 'Convert PDF',
    shortTitle: 'Convert',
    description: 'PDF to Word, Excel, PPT, JPG, PNG and back.',
    icon: 'FileType2',
    accent: 'from-indigo-500 to-blue-500',
    group: 'pdf'
  },
  {
    slug: 'pdf-edit',
    title: 'Edit PDF',
    shortTitle: 'Edit',
    description: 'Watermark, page numbers, crop, rotate, edit metadata.',
    icon: 'FileEdit',
    accent: 'from-fuchsia-500 to-pink-500',
    group: 'pdf'
  },
  {
    slug: 'pdf-secure',
    title: 'Secure PDF',
    shortTitle: 'Secure',
    description: 'Protect, unlock, sign, flatten, redact PDF documents.',
    icon: 'ShieldCheck',
    accent: 'from-emerald-500 to-green-600',
    group: 'pdf'
  },
  {
    slug: 'pdf-utility',
    title: 'PDF Utilities',
    shortTitle: 'Utilities',
    description: 'Compress, repair, OCR, compare, batch and more.',
    icon: 'Wrench',
    accent: 'from-slate-500 to-zinc-600',
    group: 'pdf'
  }
];

export function getCategory(slug: string): CategoryConfig | undefined {
  return categories.find((c) => c.slug === slug);
}
