import type { Metadata } from 'next';
import { StaticPage } from '@/components/static-page';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description: `${siteConfig.name} privacy policy. Learn how we handle uploads, cookies, and personal data.`,
  path: '/privacy'
});

export default function PrivacyPage() {
  return (
    <StaticPage
      title="Privacy Policy"
      subtitle="What data we collect, how we use it, and how we protect it."
      crumbs={[{ href: '/privacy', label: 'Privacy' }]}
      updated="May 2026"
    >
      <p>
        GOLU ("we", "us", "our") is committed to protecting your privacy. This Privacy Policy explains what data we collect when you use {siteConfig.url}, how we use it, and the choices you have.
      </p>

      <h2>1. Data you upload</h2>
      <p>
        When you use a tool that requires a file upload, the file is sent to our processing servers over an encrypted HTTPS connection. The file is held in a temporary buffer for the seconds it takes to compress, convert or otherwise process it. Once we send the result back to your browser, the source file and the processed file are <strong>permanently deleted</strong> within minutes.
      </p>
      <p>
        We never inspect, share, sell or use uploaded files for analytics, model training or any purpose other than fulfilling the tool's stated function.
      </p>

      <h2>2. Personal information</h2>
      <p>
        GOLU does <strong>not</strong> require an account, email address, phone number or any other personal information to use the tools. If you reach out via the contact form, we will only use your email to reply to your message.
      </p>

      <h2>3. Cookies and analytics</h2>
      <p>
        We use a privacy-friendly analytics setup to understand which tools are popular and how to improve them. We may set a small number of first-party cookies to remember your theme preference (light or dark). See our <a href="/cookies">Cookie Policy</a> for more.
      </p>

      <h2>4. Advertising</h2>
      <p>
        We use Google AdSense to display contextual ads. AdSense may set cookies on your browser to personalise ads, in line with Google's policies. You can opt out at any time via{' '}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.
      </p>

      <h2>5. Children</h2>
      <p>
        Our services are not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us with information, please contact us.
      </p>

      <h2>6. Your rights</h2>
      <p>
        Depending on your jurisdiction, you may have rights to access, correct or delete personal data we hold about you. Reach out via the <a href="/contact">contact page</a>, and we will respond within 30 days.
      </p>

      <h2>7. Changes</h2>
      <p>
        We may update this policy from time to time. The "Last updated" date at the top reflects the most recent revision.
      </p>
    </StaticPage>
  );
}
