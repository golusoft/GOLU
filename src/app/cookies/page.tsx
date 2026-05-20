import type { Metadata } from 'next';
import { StaticPage } from '@/components/static-page';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Cookie Policy',
  description: 'How GOLU uses cookies and similar technologies.',
  path: '/cookies'
});

export default function CookiePage() {
  return (
    <StaticPage
      title="Cookie Policy"
      crumbs={[{ href: '/cookies', label: 'Cookies' }]}
      updated="May 2026"
    >
      <p>
        We use a small number of cookies and similar storage technologies to keep GOLU working smoothly. This page explains what we use and why.
      </p>

      <h2>Strictly necessary</h2>
      <ul>
        <li><strong>theme</strong> — remembers your dark/light preference (local storage).</li>
        <li><strong>session csrf</strong> — short-lived token used to protect API requests.</li>
      </ul>

      <h2>Analytics (optional)</h2>
      <p>
        If we have an analytics provider configured, we may set first-party cookies to count anonymised visits and understand which tools are popular. We do not track you across websites.
      </p>

      <h2>Advertising (optional)</h2>
      <p>
        Google AdSense may set its own cookies to display contextual ads on the site. You can disable personalised ads at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.
      </p>

      <h2>Disabling cookies</h2>
      <p>
        Most browsers let you block or delete cookies through Settings → Privacy. Doing so may affect site functionality (for example, the dark theme will not persist).
      </p>
    </StaticPage>
  );
}
