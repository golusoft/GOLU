import type { Metadata } from 'next';
import { StaticPage } from '@/components/static-page';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'DMCA Policy',
  description: 'Copyright and DMCA takedown policy at GOLU.',
  path: '/dmca'
});

export default function DmcaPage() {
  return (
    <StaticPage
      title="DMCA Policy"
      subtitle="How to report copyright infringement."
      crumbs={[{ href: '/dmca', label: 'DMCA' }]}
      updated="May 2026"
    >
      <p>
        GOLU respects the intellectual property of others and expects users of the Service to do the same. We respond to clear and complete notices of alleged copyright infringement in accordance with the Digital Millennium Copyright Act (DMCA).
      </p>

      <h2>How to file a notice</h2>
      <p>
        To file a DMCA takedown notice, send an email to <strong>dmca@golu.tools</strong> with the following information:
      </p>
      <ol>
        <li>A physical or electronic signature of the rights holder or an authorised agent.</li>
        <li>Identification of the copyrighted work claimed to have been infringed.</li>
        <li>Identification of the material on our service that is allegedly infringing — please include the URL.</li>
        <li>Your contact information: name, address, telephone number and email.</li>
        <li>A statement that you have a good-faith belief the use is not authorised by the copyright owner.</li>
        <li>A statement, under penalty of perjury, that the information in the notice is accurate.</li>
      </ol>

      <h2>Counter-notice</h2>
      <p>
        If you believe content was removed by mistake or misidentification, you may file a counter-notice with the same email address. Your counter-notice must include your contact information, the material that was removed and a statement under penalty of perjury.
      </p>

      <h2>Repeat infringers</h2>
      <p>
        We reserve the right to terminate access to the Service for users who are determined to be repeat infringers.
      </p>
    </StaticPage>
  );
}
