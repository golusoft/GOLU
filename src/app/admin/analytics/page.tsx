import { TrendingUp, Globe, Smartphone } from 'lucide-react';
import { StatCard } from '@/components/admin/stat-card';

export default function AdminAnalyticsPage() {
  const topTools = [
    { name: 'Compress JPEG Online', runs: 48230 },
    { name: 'Merge PDF', runs: 41560 },
    { name: 'Compress PDF', runs: 38120 },
    { name: 'JPG to PDF', runs: 33205 },
    { name: 'Resize Image Online', runs: 29870 },
    { name: 'Compress Image to 100KB', runs: 25410 },
    { name: 'PNG to JPG Converter', runs: 19880 },
    { name: 'Crop Image Online', runs: 18215 }
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-display font-bold">Analytics</h1>
        <p className="text-sm text-muted-foreground">Engagement, geography and device breakdown.</p>
      </header>

      <div className="grid sm:grid-cols-3 gap-3">
        <StatCard label="Sessions (24h)" value="64,012" delta="+8.4%" trend="up" icon={<TrendingUp className="h-4 w-4" />} />
        <StatCard label="Top country" value="🇮🇳 India 38%" icon={<Globe className="h-4 w-4" />} />
        <StatCard label="Mobile share" value="71.5%" delta="+2.1%" trend="up" icon={<Smartphone className="h-4 w-4" />} />
      </div>

      <section className="rounded-xl border bg-card p-5">
        <h2 className="text-sm font-semibold mb-3">Top tools (last 30 days)</h2>
        <ul className="space-y-2">
          {topTools.map((t, i) => {
            const max = topTools[0].runs;
            const pct = (t.runs / max) * 100;
            return (
              <li key={t.name} className="flex items-center gap-3 text-sm">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-muted text-xs font-bold">{i + 1}</span>
                <span className="w-56 shrink-0">{t.name}</span>
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-600 to-violet-600" style={{ width: `${pct}%` }} />
                </div>
                <span className="w-20 text-right text-xs text-muted-foreground">{t.runs.toLocaleString()}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
