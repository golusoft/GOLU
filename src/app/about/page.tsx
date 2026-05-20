import type { Metadata } from 'next';
import { StaticPage } from '@/components/static-page';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';
import { allTools } from '@/lib/tools';

export const metadata: Metadata = buildMetadata({
  title: 'About Us',
  description: `Learn about ${siteConfig.name}, our mission to provide free, fast and private image and PDF tools for everyone.`,
  path: '/about'
});

export default function AboutPage() {
  return (
    <StaticPage
      title="About GOLU"
      subtitle="Free, fast and private image & PDF tools for everyone."
      crumbs={[{ href: '/about', label: 'About' }]}
    >
      <h2>Our mission</h2>
      <p>
        We started GOLU with a simple goal: give every person on the internet access to a clean, fast and trustworthy
        suite of image and PDF tools — without paywalls, signups, watermarks or sketchy ads.
      </p>
      <p>
        Every tool you see on GOLU is built around three non-negotiable principles: <strong>fast</strong>, <strong>private</strong> and <strong>free</strong>.
      </p>

      <h2>What we offer</h2>
      <ul>
        <li>{allTools.length}+ purpose-built tools covering everyday image and PDF chores.</li>
        <li>Mobile-first interface that works on any phone, tablet or desktop browser.</li>
        <li>Production-grade Sharp + pdf-lib pipeline running on edge servers near you.</li>
        <li>Dark mode, keyboard shortcuts, drag-and-drop, batch processing.</li>
      </ul>

      <h2>How we make money</h2>
      <p>
        We support the platform with non-intrusive contextual advertising. We never sell your data, never pop up modals
        for emails, and never gate features behind a "Pro" tier.
      </p>

      <h2>Get in touch</h2>
      <p>
        Questions, feedback or partnership ideas? Reach us at{' '}
        <a href="/contact">our contact page</a> — we read every message.
      </p>
    </StaticPage>
  );
}
