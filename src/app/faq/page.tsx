import type { Metadata } from 'next';
import { StaticPage } from '@/components/static-page';
import { buildMetadata, faqSchema } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';

export const metadata: Metadata = buildMetadata({
  title: 'Frequently Asked Questions',
  description: 'Answers to the most common questions about GOLU — pricing, privacy, formats, limits and more.',
  path: '/faq'
});

const faqs = [
  { q: 'Is GOLU really free?', a: 'Yes — every tool on GOLU is 100% free with no signup, no watermarks, no daily limits and no credit card required.' },
  { q: 'Do I need an account?', a: 'No. You can use any tool right away. We do not require email, phone or any personal information.' },
  { q: 'Are my files private?', a: 'Yes. Files are processed and auto-deleted from our servers within minutes. We never share, sell or train models on your data.' },
  { q: 'What is the maximum file size?', a: 'Most tools accept files up to 50 MB and combined uploads up to 100 MB. Larger files can be split first.' },
  { q: 'Which formats are supported?', a: 'JPG, JPEG, PNG, WEBP, AVIF, TIFF, BMP, HEIC, GIF for images. PDF for documents. Some advanced conversions (Word, Excel, PowerPoint) are marked "coming soon".' },
  { q: 'Does it work on mobile?', a: 'Yes — every tool is fully mobile-first and runs on Android, iPhone, iPad and any modern browser.' },
  { q: 'Are there hidden ads or pop-ups?', a: 'No pop-ups, no auto-play videos, no email gates. We display non-intrusive banner ads to keep the service free.' },
  { q: 'Can I use GOLU for commercial work?', a: 'Yes — outputs from our tools can be used for personal or commercial purposes, provided you own the rights to the input.' },
  { q: 'How do I report a bug?', a: 'Send an email via the contact page or use the feedback form. We read every message.' },
  { q: 'Will my photos be used to train AI models?', a: 'Never. We do not feed user uploads into any model, ours or a third party\'s.' }
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <StaticPage
        title="Frequently asked questions"
        subtitle="Everything you might wonder about GOLU."
        crumbs={[{ href: '/faq', label: 'FAQ' }]}
      >
        <div className="not-prose space-y-2">
          {faqs.map((f, i) => (
            <details key={i} className="group rounded-lg border bg-card p-4">
              <summary className="cursor-pointer list-none text-sm font-semibold flex justify-between items-start gap-3">
                {f.q}
                <span className="text-muted-foreground group-open:rotate-180 transition">▾</span>
              </summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </StaticPage>
    </>
  );
}
