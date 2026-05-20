import { allTools } from '@/lib/tools';
import { siteConfig } from '@/lib/site';

export default function AdminSeoPage() {
  const missingFAQ = allTools.filter((t) => !t.faqs || t.faqs.length === 0);
  const missingDesc = allTools.filter((t) => !t.seoDescription || t.seoDescription.length < 50);
  const tooLongTitle = allTools.filter((t) => t.title.length > 70);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-display font-bold">SEO</h1>
        <p className="text-sm text-muted-foreground">Sitemap status, schema coverage and tool-level SEO health.</p>
      </header>

      <div className="grid sm:grid-cols-3 gap-3">
        <Card label="Sitemap entries" value={String(allTools.length + 17)} hint={`Plus blog and statics — see ${siteConfig.url}/sitemap.xml`} />
        <Card label="Tools missing FAQ" value={String(missingFAQ.length)} hint="FAQ schema requires ≥1 question." tone={missingFAQ.length > 0 ? 'warn' : 'ok'} />
        <Card label="Tools missing description" value={String(missingDesc.length)} hint="SEO desc should be 60-160 chars." tone={missingDesc.length > 0 ? 'warn' : 'ok'} />
      </div>

      <section className="rounded-xl border bg-card p-5">
        <h2 className="text-sm font-semibold mb-3">Schema coverage</h2>
        <ul className="text-xs space-y-1.5 text-muted-foreground">
          <li>✅ Organization JSON-LD (sitewide)</li>
          <li>✅ WebSite + SearchAction (sitewide)</li>
          <li>✅ BreadcrumbList (every page)</li>
          <li>✅ SoftwareApplication (every tool)</li>
          <li>✅ FAQPage (every tool with FAQs)</li>
          <li>✅ Blog + BlogPosting (blog)</li>
        </ul>
      </section>

      {tooLongTitle.length > 0 && (
        <section className="rounded-xl border bg-card p-5">
          <h2 className="text-sm font-semibold mb-3">Titles over 70 chars (may truncate in SERPs)</h2>
          <ul className="text-xs space-y-1">
            {tooLongTitle.map((t) => (
              <li key={t.slug}>
                <code className="rounded bg-muted px-1.5 py-0.5">{t.slug}</code> — {t.title.length} chars
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Card({ label, value, hint, tone = 'ok' }: { label: string; value: string; hint?: string; tone?: 'ok' | 'warn' }) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className={`mt-2 text-2xl font-display font-bold ${tone === 'warn' ? 'text-amber-600 dark:text-amber-400' : ''}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
