import type { Metadata } from 'next';
import { StaticPage } from '@/components/static-page';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Use',
  description: `Terms of Use for ${siteConfig.name} — fair use, accepted content, and the limits of our service.`,
  path: '/terms'
});

export default function TermsPage() {
  return (
    <StaticPage
      title="Terms of Use"
      subtitle="The rules that govern your use of GOLU."
      crumbs={[{ href: '/terms', label: 'Terms' }]}
      updated="May 2026"
    >
      <p>
        These Terms of Use ("Terms") govern your access to and use of {siteConfig.url} ("Service"). By using the Service you agree to these Terms. If you do not agree, please do not use the Service.
      </p>

      <h2>1. Permitted use</h2>
      <p>
        You may use GOLU for lawful, personal or commercial purposes. You may not use the Service to process content that is illegal, infringes intellectual property rights, contains malware or violates the privacy of others.
      </p>

      <h2>2. Acceptable content</h2>
      <ul>
        <li>You must own the rights to any file you upload, or have permission from the rights holder.</li>
        <li>You must not upload child sexual abuse material, terrorist content or content that promotes violence.</li>
        <li>You must not use the Service to circumvent paywalls, DRM or copy-protection technologies.</li>
      </ul>

      <h2>3. Service availability</h2>
      <p>
        We aim for high uptime but the Service is provided on an "as-is" and "as-available" basis. We may modify, suspend or discontinue any tool at any time without notice.
      </p>

      <h2>4. Intellectual property</h2>
      <p>
        All trademarks, logos and designs on the Site are the property of GOLU or their respective owners. You may not copy, modify or distribute them without permission.
      </p>

      <h2>5. Disclaimer of warranties</h2>
      <p>
        We make no warranty that the Service will be error-free, uninterrupted, secure or that it will produce specific results. Use the Service at your own risk.
      </p>

      <h2>6. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, GOLU and its team will not be liable for any indirect, incidental, special, consequential or punitive damages arising from your use of the Service.
      </p>

      <h2>7. Governing law</h2>
      <p>
        These Terms are governed by the laws of the user's country of residence to the extent required, otherwise by the laws applicable where GOLU is operated.
      </p>

      <h2>8. Changes</h2>
      <p>
        We may update these Terms periodically. Continued use of the Service after a change indicates acceptance of the revised Terms.
      </p>
    </StaticPage>
  );
}
