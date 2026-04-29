import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import type { Metric } from '../types';

interface MetricCardProps {
  metric: Metric;
}

const toneClasses: Record<Metric['tone'], string> = {
  cyan: 'badge-accent',
  green: 'badge-success',
  amber: 'badge-warning',
  rose: 'badge-danger',
};

export function MetricCard({ metric }: MetricCardProps) {
  const isPositive = metric.delta.startsWith('+');
  const TrendIcon = isPositive ? ArrowUpRight : ArrowDownRight;

  return (
    <section className="panel">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-secondary text-sm font-medium">{metric.label}</p>
          <p className="text-primary mt-3 text-3xl font-semibold tracking-normal">{metric.value}</p>
          <p className="text-tertiary mt-2 text-xs leading-5">{metric.context}</p>
        </div>
        <span className={`badge ${toneClasses[metric.tone]}`}>
          <TrendIcon className="h-3.5 w-3.5" />
          {metric.delta}
        </span>
      </div>
    </section>
  );
}
