import type { Metadata } from 'next';
import Link from 'next/link';
import { LifeBuoy, BookOpen, MessageSquare, Bug } from 'lucide-react';
import { StaticPage } from '@/components/static-page';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Support',
  description: 'Get help using GOLU. Browse the FAQ, send feedback, or report a tool issue.',
  path: '/support'
});

export default function SupportPage() {
  const cards = [
    { icon: BookOpen, title: 'Read the FAQ', text: 'Quick answers to the most common questions.', href: '/faq' },
    { icon: MessageSquare, title: 'Send feedback', text: 'Suggest a feature or improvement.', href: '/feedback' },
    { icon: Bug, title: 'Report a bug', text: 'Found something broken? Tell us via Contact.', href: '/contact' },
    { icon: LifeBuoy, title: 'Other questions', text: 'Email hello@golu.tools any time.', href: '/contact' }
  ];

  return (
    <StaticPage
      title="Support"
      subtitle="We are happy to help. Pick a path below."
      crumbs={[{ href: '/support', label: 'Support' }]}
    >
      <div className="not-prose grid sm:grid-cols-2 gap-3 my-6">
        {cards.map((c) => (
          <Link key={c.title} href={c.href} className="group rounded-xl border bg-card p-5 hover:border-primary/40 transition">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
              <c.icon className="h-5 w-5" />
            </span>
            <p className="mt-3 font-semibold">{c.title}</p>
            <p className="text-sm text-muted-foreground">{c.text}</p>
          </Link>
        ))}
      </div>

      <h2>Common issues</h2>
      <ul>
        <li><strong>"Upload too big"</strong> — try splitting your PDF or compressing your photo first.</li>
        <li><strong>"Processing failed"</strong> — refresh and try again. Most failures are due to a transient network issue.</li>
        <li><strong>"Format not supported"</strong> — convert to JPG or PNG using our format converter, then run the tool you need.</li>
        <li><strong>"Coming soon"</strong> — that tool is under polish. We've listed close alternatives on the same page.</li>
      </ul>
    </StaticPage>
  );
}
