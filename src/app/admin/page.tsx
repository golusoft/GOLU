import { Activity, Users, FileBox, Zap } from 'lucide-react';
import { StatCard } from '@/components/admin/stat-card';
import { allTools, getTrendingTools } from '@/lib/tools';

export default function AdminDashboard() {
  const trending = getTrendingTools(5);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-display font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">A snapshot of activity across the platform.</p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Tools live" value={allTools.length} delta="+0 this week" icon={<FileBox className="h-4 w-4" />} />
        <StatCard label="Files processed (24h)" value="184,210" delta="+12.4%" trend="up" icon={<Activity className="h-4 w-4" />} />
        <StatCard label="Active users (24h)" value="42,915" delta="+3.1%" trend="up" icon={<Users className="h-4 w-4" />} />
        <StatCard label="P95 latency" value="318 ms" delta="-9 ms" trend="up" icon={<Zap className="h-4 w-4" />} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <section className="rounded-xl border bg-card p-5">
          <h2 className="text-sm font-semibold mb-3">Top trending tools</h2>
          <ul className="divide-y">
            {trending.map((t, i) => (
              <li key={t.slug} className="flex items-center justify-between py-2 text-sm">
                <span className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-muted text-xs font-bold">{i + 1}</span>
                  {t.title}
                </span>
                <span className="text-xs text-muted-foreground">{Math.floor(Math.random() * 5000) + 1000} runs/day</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border bg-card p-5">
          <h2 className="text-sm font-semibold mb-3">Recent errors</h2>
          <p className="text-xs text-muted-foreground">Sample data for the demo dashboard.</p>
          <ul className="mt-3 space-y-2 text-xs">
            <li className="rounded-md bg-amber-500/10 border border-amber-500/30 p-2">
              <p className="font-medium text-amber-700 dark:text-amber-400">413 — combined upload size exceeds 100 MB</p>
              <p className="text-muted-foreground">/api/process/pdf-merge · 4 occurrences</p>
            </li>
            <li className="rounded-md bg-rose-500/10 border border-rose-500/30 p-2">
              <p className="font-medium text-rose-700 dark:text-rose-400">500 — Sharp: Unsupported HEIC variant</p>
              <p className="text-muted-foreground">/api/process/image-format-convert · 1 occurrence</p>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
