export const siteConfig = {
  name: 'GOLU',
  tagline: 'Free Image & PDF Tools',
  description:
    'Free online image and PDF tools. Compress, convert, resize, merge, split, watermark — all 100% free, no signup, no watermarks. Lightning fast and mobile-friendly.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://golu.tools',
  ogImage: '/og.png',
  twitter: '@golutools',
  author: 'GOLU',
  keywords: [
    'image compressor', 'pdf tools', 'compress jpeg', 'compress pdf',
    'merge pdf', 'split pdf', 'image to pdf', 'resize image online',
    'jpg to png', 'png to jpg', 'pdf converter', 'free image tools',
    'free pdf tools', 'compress image to 20kb', 'compress image to 100kb'
  ]
};

export type SiteConfig = typeof siteConfig;
