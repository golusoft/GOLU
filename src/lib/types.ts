import type { LucideIcon } from 'lucide-react';

export type ToolCategorySlug =
  | 'compress-image'
  | 'resize-image'
  | 'convert-image'
  | 'edit-image'
  | 'image-utility'
  | 'pdf-organize'
  | 'pdf-convert'
  | 'pdf-edit'
  | 'pdf-secure'
  | 'pdf-utility';

export type ProcessorKind =
  // image
  | 'image-compress-target-kb'
  | 'image-compress-quality'
  | 'image-resize'
  | 'image-resize-preset'
  | 'image-crop'
  | 'image-rotate'
  | 'image-format-convert'
  | 'image-to-pdf'
  | 'image-watermark'
  | 'image-blur'
  | 'image-sharpen'
  | 'image-dpi'
  | 'image-metadata'
  | 'image-bulk-compress'
  | 'image-merge'
  | 'image-split'
  | 'image-collage'
  | 'image-color-picker'
  | 'image-format-detect'
  // client-only
  | 'client-qr-generator'
  | 'client-barcode-generator'
  | 'client-screenshot-to-pdf'
  // pdf
  | 'pdf-merge'
  | 'pdf-split'
  | 'pdf-compress'
  | 'pdf-rotate'
  | 'pdf-delete-pages'
  | 'pdf-extract-pages'
  | 'pdf-organize'
  | 'pdf-to-image'
  | 'pdf-to-text'
  | 'pdf-watermark'
  | 'pdf-page-numbering'
  | 'pdf-protect'
  | 'pdf-unlock'
  | 'pdf-metadata'
  | 'pdf-flatten'
  | 'pdf-crop'
  | 'pdf-extract-images'
  | 'pdf-grayscale'
  // generic placeholder for office conversions (server-side stubs)
  | 'office-to-pdf'
  | 'pdf-to-office'
  | 'html-to-pdf'
  | 'tiff-to-pdf'
  | 'zip-pdf'
  | 'resume-builder'
  | 'invoice-generator'
  | 'gif-compress'
  | 'gif-make';

export interface ToolFAQ { q: string; a: string; }

export interface ToolPreset {
  label: string;
  values: Record<string, string | number | boolean>;
}

export interface ToolConfig {
  /** URL slug (must be globally unique) */
  slug: string;
  /** Display name shown on UI */
  title: string;
  /** Short tagline used in cards & meta */
  tagline: string;
  /** Long marketing description rendered on tool page */
  description: string;
  /** Category bucket */
  category: ToolCategorySlug;
  /** Which processor engine to dispatch to */
  processor: ProcessorKind;
  /** Lucide icon name (looked up at render time) */
  icon: string;
  /** SEO meta title (defaults to title + site.name) */
  seoTitle?: string;
  /** SEO description (60–160 chars recommended) */
  seoDescription: string;
  /** Targeted keywords */
  keywords: string[];
  /** Per-tool default options forwarded to the processor */
  defaults?: Record<string, string | number | boolean>;
  /** Optional UI presets (e.g. "Passport 35x45mm") */
  presets?: ToolPreset[];
  /** Accepted MIME types or extension hints for upload */
  accept?: string;
  /** Allow multiple file uploads */
  multiple?: boolean;
  /** Maximum file size in bytes for this tool (default 50 MB) */
  maxBytes?: number;
  /** Marked trending for SEO sections */
  trending?: boolean;
  /** Marked new */
  isNew?: boolean;
  /** When set, tool is rendered but processing not yet implemented (UI-only stub) */
  comingSoon?: boolean;
  /** Long-form FAQ content for the page (also feeds FAQ schema) */
  faqs: ToolFAQ[];
  /** "How it works" steps shown on the tool page */
  steps?: string[];
  /** Slugs of related tools for cross-linking */
  related?: string[];
}

export interface CategoryConfig {
  slug: ToolCategorySlug;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  /** color accent for category cards */
  accent: string;
  group: 'image' | 'pdf';
}
