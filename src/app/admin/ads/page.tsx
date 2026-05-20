export default function AdminAdsPage() {
  const slots = [
    { id: 'home-mid', page: '/', format: 'horizontal', ctr: '1.2%' },
    { id: 'tool-mid', page: '/tools/[slug]', format: 'in-content', ctr: '2.4%' },
    { id: 'tool-sidebar', page: '/tools/[slug]', format: 'sidebar', ctr: '0.9%' },
    { id: 'tool-bottom', page: '/tools/[slug]', format: 'horizontal', ctr: '1.8%' },
    { id: 'tools-bottom', page: '/tools', format: 'horizontal', ctr: '1.1%' },
    { id: 'category-bottom', page: '/categories/[slug]', format: 'horizontal', ctr: '1.0%' },
    { id: 'trending-bottom', page: '/trending', format: 'horizontal', ctr: '1.4%' }
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-display font-bold">Ad placements</h1>
        <p className="text-sm text-muted-foreground">All AdSense slot IDs and where they render.</p>
      </header>

      <div className="rounded-xl border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-3">Slot ID</th>
              <th className="text-left px-4 py-3">Page</th>
              <th className="text-left px-4 py-3">Format</th>
              <th className="text-right px-4 py-3">CTR (sample)</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {slots.map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-3"><code className="text-xs rounded bg-muted px-1.5 py-0.5">{s.id}</code></td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{s.page}</td>
                <td className="px-4 py-3 text-xs">{s.format}</td>
                <td className="px-4 py-3 text-right text-xs text-muted-foreground">{s.ctr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
