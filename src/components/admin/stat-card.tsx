import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  delta?: string;
  trend?: 'up' | 'down' | 'flat';
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({ label, value, delta, trend = 'flat', icon, className }: StatCardProps) {
  return (
    <div className={cn('rounded-xl border bg-card p-4', className)}>
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        {icon && <span className="grid h-8 w-8 place-items-center rounded-md bg-primary/10 text-primary">{icon}</span>}
      </div>
      <p className="mt-2 text-2xl font-display font-bold">{value}</p>
      {delta && (
        <p className={cn(
          'mt-1 text-xs font-medium',
          trend === 'up' && 'text-emerald-600 dark:text-emerald-400',
          trend === 'down' && 'text-rose-600 dark:text-rose-400',
          trend === 'flat' && 'text-muted-foreground'
        )}>
          {delta}
        </p>
      )}
    </div>
  );
}
