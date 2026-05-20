import type { Metadata } from 'next';
import { StaticPage } from '@/components/static-page';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Disclaimer',
  description: 'GOLU disclaimer — limits of liability, accuracy and use of our tools.',
  path: '/disclaimer'
});

export default function DisclaimerPage() {
  return (
    <StaticPage
      title="Disclaimer"
      crumbs={[{ href: '/disclaimer', label: 'Disclaimer' }]}
      updated="May 2026"
    >
      <p>
        The information and tools provided on GOLU are for general informational and convenience purposes only. While we put our best effort into ensuring accuracy and reliability, we make no warranties about completeness, fitness for a particular purpose, or absolute correctness of any output produced by our tools.
      </p>

      <h2>No professional advice</h2>
      <p>
        Tools that touch on legal, financial, medical or government documents (for example, signing PDFs, generating invoices or producing forms) are <strong>not</strong> a substitute for advice from a qualified professional. Always verify with the relevant authority or expert before relying on any output for an official or legal purpose.
      </p>

      <h2>Output accuracy</h2>
      <p>
        Image and PDF processing involves trade-offs between size, quality and fidelity. Different inputs may produce slightly different outputs. We do not guarantee a specific file size, resolution or visual result.
      </p>

      <h2>External links</h2>
      <p>
        Our site may contain links to third-party websites. We are not responsible for the content, privacy practices or accuracy of these external sites.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        Under no circumstances will GOLU be liable for any direct, indirect or consequential loss arising from the use of, or inability to use, our tools or any output produced by them.
      </p>
    </StaticPage>
  );
}
