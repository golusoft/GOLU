import type { Metadata } from 'next';
import { StaticPage } from '@/components/static-page';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Send Feedback',
  description: 'Share your thoughts, suggestions and feature requests with the GOLU team.',
  path: '/feedback'
});

export default function FeedbackPage() {
  return (
    <StaticPage
      title="Send feedback"
      subtitle="Tell us what's missing, what's broken, or what you'd love to see."
      crumbs={[{ href: '/feedback', label: 'Feedback' }]}
    >
      <form className="not-prose space-y-4 rounded-xl border bg-card p-5" action="mailto:feedback@golu.tools" method="post" encType="text/plain">
        <div>
          <label className="text-xs uppercase tracking-wide text-muted-foreground">Type of feedback</label>
          <select name="type" className="mt-1.5 h-10 w-full rounded-md border bg-background px-3 text-sm">
            <option>Feature request</option>
            <option>Tool suggestion</option>
            <option>Bug report</option>
            <option>General feedback</option>
            <option>Partnership</option>
          </select>
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide text-muted-foreground">Your name (optional)</label>
          <input name="name" className="mt-1.5 h-10 w-full rounded-md border bg-background px-3 text-sm" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide text-muted-foreground">Email (optional, for replies)</label>
          <input name="email" type="email" className="mt-1.5 h-10 w-full rounded-md border bg-background px-3 text-sm" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide text-muted-foreground">Your message</label>
          <textarea name="message" rows={6} required placeholder="Tell us anything…" className="mt-1.5 w-full rounded-md border bg-background px-3 py-2 text-sm" />
        </div>
        <button type="submit" className="rounded-md bg-foreground px-4 py-2 text-sm font-semibold text-background hover:opacity-90">
          Send feedback
        </button>
      </form>

      <p className="mt-4 text-xs text-muted-foreground">
        We typically reply within one business day. For urgent issues, see our <a href="/support">support page</a>.
      </p>
    </StaticPage>
  );
}
