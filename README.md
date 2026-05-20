# GOLU — Free Image & PDF Tools

A production-grade, config-driven, SEO-dominating platform of free image and PDF tools — no signup, no watermarks, no ads-by-default.

> **100+ tools** from a single `[slug]` route, **real Sharp + pdf-lib pipelines**, full SEO stack, AdSense-ready slots, dark mode, mobile-first.

---

## Tech stack

- **Next.js 15** (App Router, RSC, static + dynamic) — TypeScript everywhere.
- **Tailwind CSS** + **ShadCN-style primitives** (no runtime CSS-in-JS).
- **Sharp** for image processing (compress, resize, convert, watermark, blur, sharpen, DPI, EXIF, merge, split, collage).
- **pdf-lib** for PDF processing (merge, split, rotate, delete/extract pages, watermark, page numbering, metadata, image-to-PDF, flatten).
- **qrcode** + **bwip-js** for client-side QR / barcode generation.
- **next-themes** for dark/light mode.
- **lucide-react** for icons.
- **framer-motion** ready for advanced animations.

---

## What's actually working

### ✅ Real, production-quality processors

**Image (server-side, Sharp):**

| Tool | Engine |
|---|---|
| Compress to 20 / 50 / 100 / 200 / 300 KB / 1 MB | iterative quality + downscale targeting |
| Compress JPEG / PNG by quality | mozjpeg + palette quantisation |
| Bulk image compressor | parallel batch |
| Resize (px) + presets (passport, SSC, UPSC, NEET, IG, WhatsApp DP, YouTube) | width/height/fit |
| Photo resizer in cm + DPI converter | unit ↔ px conversion |
| Crop | region extraction with bounds clamping |
| Rotate | any angle, transparent background |
| Format convert (JPG/PNG/WEBP/AVIF/TIFF) | with auto white-fill for JPG |
| Watermark | SVG composite, 5 positions, opacity |
| Blur / Sharpen | Gaussian blur, sigma sharpening |
| Metadata viewer | EXIF → JSON |
| Merge images | horizontal / vertical |
| Split image | r×c grid slicing |
| Photo collage | grid layout with gap |

**PDF (server-side, pdf-lib):**

| Tool | Engine |
|---|---|
| Merge PDF | preserves bookmarks/metadata |
| Split PDF | by ranges or every page |
| Rotate PDF | any angle, all or specific pages |
| Delete pages / Extract pages / Organize | page list parser (`1-3, 5, 7-9`) |
| Compress PDF | re-save with object streams |
| Watermark PDF | rotated text stamp at 5 positions |
| Page numbering | `Page {n} of {total}` template |
| Metadata editor | title/author/subject/keywords |
| Image to PDF | A4/A3/A5/Letter/fit, portrait/landscape, HEIC supported |
| Flatten PDF | flattens AcroForm fields |

**Client-side (no upload):**

- QR Code Generator (PNG + SVG export, custom colors, ECC level)
- Barcode Generator (CODE128, EAN, UPC, ITF14, etc. via bwip-js)
- Color Picker from Image (canvas-based, history + clipboard copy)

### 🚧 Coming soon (gracefully stubbed)

Tools that need pdfjs-dist, LibreOffice, OCR engines, or canvas-native PDF rasterization:
- PDF to JPG/PNG/Text/Word/Excel/PPT/Office, OCR PDF, Repair PDF
- Office to PDF (Word, Excel, PPT)
- HTML to PDF, TIFF to PDF, ZIP → PDF / PDF → ZIP
- Protect / Unlock / eSign PDF
- Resume / Invoice PDF builders
- GIF Compressor / GIF Maker
- Extract images from PDF, Convert PDF to B&W, Compare PDF, Online PDF Editor

These tools have **full UI + SEO + sitemap entries** and surface a helpful "coming soon" panel with related working tools — so they still earn search traffic.

---

## Architecture

### Config-driven tool engine

Every tool is **data, not code**. A new tool is one entry in `src/lib/tools/{image,pdf}-tools.ts`:

```ts
{
  slug: 'compress-image-to-50kb',
  title: 'Compress Image to 50KB',
  category: 'compress-image',
  processor: 'image-compress-target-kb',  // ← which engine
  defaults: { targetKb: 50 },             // ← engine inputs
  faqs: [...],                            // ← FAQ schema source
  trending: true,
  // ...
}
```

The engine pipeline:

```
[FileDropzone]  →  [FilePreview]  →  [OptionsPanel]  →  [submit]
                                                          ↓
              POST /api/process/[processor]  (FormData: files[] + options JSON)
                                                          ↓
              processors/index.ts  →  image.ts (Sharp) | pdf.ts (pdf-lib)
                                                          ↓
              Response: { results: [{ b64, mime, filename, originalBytes }] }
                                                          ↓
              [DownloadSection] (per-file + bulk download, savings %)
```

### Directory layout

```
src/
├── app/
│   ├── layout.tsx              # root: theme + toast + header/footer + JSON-LD
│   ├── page.tsx                # homepage
│   ├── tools/
│   │   ├── page.tsx            # /tools directory with filters
│   │   └── [slug]/page.tsx     # dynamic tool page (100 statically pre-rendered)
│   ├── categories/             # /categories + /categories/[slug]
│   ├── blog/                   # /blog + /blog/[slug]
│   ├── search/                 # full-text search
│   ├── trending/, new/         # discovery pages
│   ├── about/, contact/, ...   # 10 static legal/info pages
│   ├── admin/                  # admin panel skeleton (9 pages)
│   ├── api/process/[processor]/route.ts  # single API entry
│   ├── sitemap.ts, robots.ts   # SEO conventions
│   └── error.tsx, not-found.tsx, loading.tsx
├── components/
│   ├── ui/                     # button, card, input, label, badge, skeleton, toast, progress
│   ├── layout/                 # header, footer
│   ├── tool/                   # tool-runner, generic-processor, options-panel, qr/barcode/color/coming-soon
│   ├── upload/                 # file-dropzone, file-preview, processing-state, download-section, use-file-processor
│   ├── ads/                    # ad-slot
│   ├── admin/                  # stat-card
│   └── ...                     # tool-card, category-card, breadcrumbs, json-ld, static-page, theme-toggle, icon
├── lib/
│   ├── tools/                  # 50 image + 50 pdf tool configs + helpers
│   ├── categories.ts           # 10 categories
│   ├── blog.ts                 # blog post data
│   ├── seo.ts                  # metadata + JSON-LD generators
│   ├── site.ts                 # site-wide config
│   ├── types.ts                # ToolConfig, ProcessorKind, etc.
│   └── utils.ts
└── server/
    ├── processors/
    │   ├── index.ts            # ProcessorKind → handler dispatch
    │   ├── image.ts            # 16 Sharp handlers
    │   ├── pdf.ts              # 11 pdf-lib handlers
    │   └── types.ts            # ProcessorFn, ProcessedFile, ProcessorError
    └── rate-limit.ts           # in-memory token-bucket rate limiter
```

---

## SEO infrastructure

Every page ships with:

- **Dynamic metadata** — `buildMetadata()` generates title template, canonical, OG, Twitter card, robots directives, theme-color, keywords merge.
- **JSON-LD schemas** — Organization, WebSite (+SearchAction), BreadcrumbList, FAQPage, SoftwareApplication, Blog, BlogPosting.
- **Auto sitemap** — `app/sitemap.ts` with all 100 tools + categories + blog posts + statics, hourly revalidate.
- **robots.txt** — blocks `/admin`, `/api/`, GPTBot, CCBot.
- **Per-tool FAQ schema** — generated from the `faqs` array in each tool config.

Result: every tool page is a rich, indexable, search-friendly URL out of the box.

---

## Performance

- **Static generation** — tool pages and category pages are statically rendered (`generateStaticParams` + `dynamicParams=false`).
- **Edge-friendly** — small JS bundles, dynamic imports for heavy client tools (QR, barcode, color picker).
- **Image optimization** — `next/image` with AVIF + WEBP, year-long cache.
- **HTTP headers** — security headers (X-Frame, CSP-friendly), immutable caching for static assets.
- **Rate limiting** — in-memory token bucket (60 req/min per IP). Swap for Upstash/Redis in multi-instance prod.
- **Upload caps** — per-file (configurable) + 100 MB combined, 60-second processing deadline.
- **No persistence** — uploads live in memory only, auto-discarded after response.

---

## Monetization

`<AdSlot />` component supports five formats: `horizontal`, `rectangle`, `sidebar`, `sticky-mobile`, `in-content`. Set `NEXT_PUBLIC_ADSENSE_CLIENT` and slot IDs render real AdSense markup; otherwise a subtle dashed-border placeholder reserves the layout.

Slots are placed where they help (tool sidebar, mid-content, between sections) and never block the dropzone or download CTA.

---

## Admin panel

`/admin` (noindex) — 9 read-only pages: dashboard, tools catalog, SEO health, blog manager, analytics, upload monitoring, ad placements, sitemap status, error logs. Wire to your DB / CMS / log aggregator to enable editing and live data.

---

## Running it

```bash
# install
npm install

# dev
npm run dev

# typecheck
npm run typecheck

# production build
npm run build && npm start
```

### Environment variables

Copy `.env.example` → `.env.local` and set what you need:

```
NEXT_PUBLIC_SITE_URL=https://golu.tools
NEXT_PUBLIC_SITE_NAME=GOLU
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX        # optional — Google Analytics
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-…   # optional — Google AdSense
ADMIN_PASSWORD=change-me              # placeholder for admin auth wiring
```

---

## How to add a new tool

1. Drop a config entry into `src/lib/tools/image-tools.ts` or `pdf-tools.ts`:

   ```ts
   {
     slug: 'compress-image-to-75kb',
     title: 'Compress Image to 75KB',
     tagline: '…',
     description: '…',
     category: 'compress-image',
     processor: 'image-compress-target-kb',
     icon: 'FileDown',
     seoDescription: '…',
     keywords: ['compress image to 75kb'],
     defaults: { targetKb: 75 },
     accept: 'image/*',
     faqs: [/*…*/]
   }
   ```

2. That's it. The tool is automatically:
   - Listed in `/tools`, `/categories/[slug]`, mega-menu, search index, sitemap.
   - Rendered at `/tools/compress-image-to-75kb` with full SEO.
   - Wired to the existing Sharp pipeline.

If the tool needs a brand-new engine, add a handler in `src/server/processors/image.ts` (or `pdf.ts`), register it in `processors/index.ts`, optionally add an option-panel case in `src/components/tool/options-panel.tsx`.

---

## Honest scope notes

- **PDF rasterization** (PDF → image, PDF → text, OCR, extract embedded images) needs `pdfjs-dist` with a canvas backend or external services (Tesseract for OCR). These are intentionally stubbed with a friendly "coming soon" UI rather than half-working processors.
- **Office conversions** (Word/Excel/PPT ↔ PDF) need LibreOffice or a hosted converter (CloudConvert, Adobe Document API). Same stub pattern.
- **PDF compression** uses pdf-lib's object-stream re-save which gives modest wins on already-modern PDFs. For aggressive compression you'd route image streams through Sharp — straightforward extension hook in `pdf.ts`.

These are documented in the registry (`comingSoon: true`) and surface real value — they earn SEO traffic and give users a related working tool.

---

## License

UNLICENSED — adjust to your needs.
