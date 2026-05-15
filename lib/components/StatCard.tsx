'use client';

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'neutral';
  status?: 'healthy' | 'warning' | 'critical';
}

export default function StatCard({ label, value, trend, status }: StatCardProps) {
  const trendArrow = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';
  const trendColor = trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-rose-400' : 'text-slate-400';
  const statusDot = status === 'healthy' ? 'bg-emerald-500' : status === 'warning' ? 'bg-amber-500' : status === 'critical' ? 'bg-rose-500' : 'bg-slate-500';

  return (
    <div className="relative bg-slate-800/80 border border-slate-700 rounded-xl p-4 flex flex-col gap-1 hover:border-slate-500 transition-colors">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</span>
        {status && <span className={`w-2.5 h-2.5 rounded-full ${statusDot}`} />}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-white">{value}</span>
        {trend && (
          <span className={`text-lg font-semibold ${trendColor}`}>
            {trendArrow}
          </span>
        )}
      </div>
    </div>
  );
}
