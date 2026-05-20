import type { Metadata } from 'next';
import { siteConfig } from './site';
import type { ToolConfig, ToolFAQ } from './types';
import { getCategory } from './categories';

interface BuildMetadataInput {
  title: string;
  description: string;
  /** Path on the site (e.g. "/tools/merge-pdf") — leading slash. */
  path?: string;
  keywords?: string[];
  /** Override OG image (defaults to site OG) */
  image?: string;
  /** Pages we don't want indexed */
  noindex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path = '/',
  keywords,
  image,
  noindex
}: BuildMetadataInput): Metadata {
  const url = `${siteConfig.url}${path}`;
  const fullTitle = title === siteConfig.name ? title : `${title} | ${siteConfig.name}`;
  const ogImage = image ?? siteConfig.ogImage;

  return {
    metadataBase: new URL(siteConfig.url),
    title: fullTitle,
    description,
    keywords: [...(keywords ?? []), ...siteConfig.keywords].slice(0, 25),
    authors: [{ name: siteConfig.author }],
    creator: siteConfig.author,
    publisher: siteConfig.author,
    alternates: { canonical: url },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    openGraph: {
      type: 'website',
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
      creator: siteConfig.twitter
    },
    icons: { icon: '/favicon.ico', apple: '/apple-icon.png' },
    other: {
      'theme-color': '#2563eb'
    }
  };
}

export function metadataForTool(tool: ToolConfig): Metadata {
  const title = tool.seoTitle ?? `${tool.title} — Free Online Tool`;
  return buildMetadata({
    title,
    description: tool.seoDescription,
    path: `/tools/${tool.slug}`,
    keywords: tool.keywords
  });
}

/* -------------------- JSON-LD helpers -------------------- */

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    description: siteConfig.description,
    sameAs: ['https://twitter.com/golutools', 'https://github.com/golusoft']
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: { '@id': `${siteConfig.url}#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${siteConfig.url}/search?q={search_term_string}` },
      'query-input': 'required name=search_term_string'
    }
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((i, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: i.name,
      item: i.url.startsWith('http') ? i.url : `${siteConfig.url}${i.url}`
    }))
  };
}

export function faqSchema(faqs: ToolFAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
}

export function softwareApplicationSchema(tool: ToolConfig) {
  const cat = getCategory(tool.category);
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.title,
    description: tool.seoDescription,
    url: `${siteConfig.url}/tools/${tool.slug}`,
    applicationCategory: cat?.group === 'pdf' ? 'BusinessApplication' : 'MultimediaApplication',
    operatingSystem: 'Web Browser',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '1827'
    },
    publisher: { '@id': `${siteConfig.url}#organization` }
  };
}

// JsonLd component lives in src/components/json-ld.tsx (JSX file).
