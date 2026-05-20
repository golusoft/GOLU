import type { Metadata } from 'next';
import { Mail, MessageSquare, LifeBuoy } from 'lucide-react';
import { StaticPage } from '@/components/static-page';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us',
  description: 'Get in touch with the GOLU team. Send feedback, partnership ideas, or report a tool issue.',
  path: '/contact'
});

export default function ContactPage() {
  return (
    <StaticPage
      title="Contact us"
      subtitle="We read every message. Most replies go out within 24 hours."
      crumbs={[{ href: '/contact', label: 'Contact' }]}
    >
      <div className="not-prose grid sm:grid-cols-3 gap-3 my-6">
        {[
          { icon: Mail, title: 'Email', text: 'hello@golu.tools' },
          { icon: MessageSquare, title: 'Feedback', text: 'Share product ideas at /feedback' },
          { icon: LifeBuoy, title: 'Support', text: 'Check the FAQ first at /faq' }
        ].map((c) => (
          <div key={c.title} className="rounded-xl border bg-card p-4">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary">
              <c.icon className="h-4 w-4" />
            </span>
            <p className="mt-2 text-sm font-semibold">{c.title}</p>
            <p className="text-xs text-muted-foreground">{c.text}</p>
          </div>
        ))}
      </div>

      <h2>Send a message</h2>
      <form className="not-prose space-y-3 rounded-xl border bg-card p-5" action="mailto:hello@golu.tools" method="post" encType="text/plain">
        <div className="grid sm:grid-cols-2 gap-3">
          <input name="name" placeholder="Your name" required className="h-10 w-full rounded-md border bg-background px-3 text-sm" />
          <input name="email" type="email" placeholder="Email address" required className="h-10 w-full rounded-md border bg-background px-3 text-sm" />
        </div>
        <input name="subject" placeholder="Subject" className="h-10 w-full rounded-md border bg-background px-3 text-sm" />
        <textarea name="message" placeholder="Your message…" rows={5} required className="w-full rounded-md border bg-background px-3 py-2 text-sm" />
        <button type="submit" className="rounded-md bg-foreground px-4 py-2 text-sm font-semibold text-background hover:opacity-90">
          Send message
        </button>
      </form>

      <p className="mt-4 text-xs text-muted-foreground">
        For DMCA notices, please write directly to <a href="/dmca">our DMCA contact</a>.
      </p>
    </StaticPage>
  );
}
