export default function AdminLogsPage() {
  const logs = [
    { ts: '2026-05-20 09:14:21', level: 'error', msg: 'Sharp: Unsupported HEIC variant for /api/process/image-format-convert' },
    { ts: '2026-05-20 09:08:11', level: 'warn', msg: 'Rate limit hit: 60 req/min from 198.51.100.4' },
    { ts: '2026-05-20 08:52:03', level: 'warn', msg: '413 — combined upload size 142 MB exceeds 100 MB cap' },
    { ts: '2026-05-20 08:30:10', level: 'info', msg: 'Sitemap regenerated (140 URLs)' },
    { ts: '2026-05-20 07:11:44', level: 'error', msg: 'pdf-lib: PDF appears encrypted (file: contract.pdf)' }
  ];

  const tone: Record<string, string> = {
    error: 'text-rose-600 dark:text-rose-400',
    warn: 'text-amber-600 dark:text-amber-400',
    info: 'text-blue-600 dark:text-blue-400'
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-display font-bold">Error logs</h1>
        <p className="text-sm text-muted-foreground">Recent server-side warnings and errors (in-memory demo).</p>
      </header>

      <div className="rounded-xl border bg-card p-2">
        <ul className="divide-y font-mono text-xs">
          {logs.map((l, i) => (
            <li key={i} className="flex items-start gap-3 px-3 py-2">
              <span className="text-muted-foreground shrink-0">{l.ts}</span>
              <span className={`shrink-0 uppercase font-bold ${tone[l.level]}`}>{l.level}</span>
              <span className="flex-1">{l.msg}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-muted-foreground">
        For production, hook this view to your log aggregator (e.g. Logtail, Sentry, Axiom).
      </p>
    </div>
  );
}
