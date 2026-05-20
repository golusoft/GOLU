export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date string */
  date: string;
  author: string;
  tags: string[];
  /** Optional cover image (public path) */
  cover?: string;
  /** Markdown-style body. Rendered with simple paragraph splitter to avoid heavy MD deps. */
  body: string;
  /** Estimated read minutes */
  read?: number;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-compress-image-to-20kb',
    title: 'How to Compress an Image to 20 KB Without Losing Quality',
    excerpt:
      'A practical, step-by-step guide for SSC, UPSC and bank form uploads — get any photo under 20 KB while keeping it readable.',
    date: '2026-05-01',
    author: 'GOLU Team',
    tags: ['compress', 'guide', 'forms'],
    read: 4,
    body: `Government and competitive exam websites in India often require photo uploads under 20 KB. This guide walks you through the safest way to compress your photo without making it unreadable.

Step 1 — Start with the original. Always upload the original photo (not a screenshot or copy). The cleaner the source, the better the compressed result.

Step 2 — Use GOLU's Compress Image to 20KB tool. Drop your photo and the engine progressively re-encodes it: it first tries quality reduction, then resizing, then both — until the output is just under 20 KB.

Step 3 — Inspect the result. Open the downloaded image at 100% zoom and confirm your face / signature remains clearly visible.

Step 4 — Upload to the form. If the portal complains the file is over the limit, run the tool once more with a slightly lower target (18 KB).

A few practical tips: shoot in good light, prefer a plain background, and avoid heavy editing apps that bloat metadata. Modern phones embed location, lens and edit history that adds 50–200 KB before any compression — strip metadata first if you can.`
  },
  {
    slug: 'merge-pdf-vs-combine-pdf',
    title: 'Merge PDF vs Combine PDF — Are They Different?',
    excerpt:
      'They sound the same — but a few subtle differences matter when bookmarks, page sizes and form fields are involved.',
    date: '2026-04-12',
    author: 'GOLU Team',
    tags: ['pdf', 'merge', 'guide'],
    read: 3,
    body: `"Merge" and "combine" are used interchangeably across most PDF tools, but they carry slightly different expectations.

Merging usually preserves bookmarks, internal links and form fields from each input file in the output. Combining sometimes flattens those elements for a smaller, more uniform file.

For most users — students, freelancers, accountants — the practical difference is invisible. GOLU's Merge PDF tool keeps bookmarks and metadata intact while normalizing page sizes so your final document prints cleanly on A4 or Letter.

If you're consolidating signed contracts, prefer "merge" so signatures, certifications and any AcroForm data carry across. If you're packaging marketing collateral, either works.`
  },
  {
    slug: 'jpg-png-webp-which-format',
    title: 'JPG vs PNG vs WEBP — Which Image Format Should You Use?',
    excerpt:
      'A no-nonsense decision guide for photos, logos, screenshots and web hero images.',
    date: '2026-03-20',
    author: 'GOLU Team',
    tags: ['format', 'image', 'web'],
    read: 5,
    body: `JPG is best for photographs and complex images with millions of colors. It uses lossy compression — meaning quality goes down each time you re-save it — but file sizes stay small.

PNG is best for logos, screenshots and any image with sharp edges or transparency. It is lossless, so it stays crisp, but files are usually 3–5x larger than JPG for the same photo.

WEBP is the modern compromise. It supports transparency like PNG but compresses photos as efficiently as JPG (often 25–35% smaller). Every modern browser supports it.

Quick rule: photos → JPG or WEBP, logos → PNG or WEBP, screenshots → PNG.`
  }
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
