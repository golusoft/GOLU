import { StatCard } from '@/components/admin/stat-card';
import { HardDrive, Upload, Clock } from 'lucide-react';

export default function AdminUploadsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-display font-bold">Upload monitoring</h1>
        <p className="text-sm text-muted-foreground">Throughput, storage usage and cleanup health.</p>
      </header>

      <div className="grid sm:grid-cols-3 gap-3">
        <StatCard label="Uploads/min" value="312" delta="+5%" trend="up" icon={<Upload className="h-4 w-4" />} />
        <StatCard label="Avg processing time" value="1.4 s" icon={<Clock className="h-4 w-4" />} />
        <StatCard label="Temp storage" value="218 MB" delta="auto-cleared every 10 min" icon={<HardDrive className="h-4 w-4" />} />
      </div>

      <section className="rounded-xl border bg-card p-5">
        <h2 className="text-sm font-semibold mb-3">Cleanup policy</h2>
        <ul className="text-xs text-muted-foreground space-y-1.5">
          <li>• In-memory only; nothing persisted to disk.</li>
          <li>• Temp buffers freed immediately after response.</li>
          <li>• Rate limit: 60 requests / minute / IP.</li>
          <li>• Combined upload cap: 100 MB per request.</li>
        </ul>
      </section>
    </div>
  );
}
