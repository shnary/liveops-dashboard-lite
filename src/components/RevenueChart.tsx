import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { RevenuePoint } from '../types';

interface RevenueChartProps {
  data: RevenuePoint[];
  simulated: boolean;
}

export function RevenueChart({ data, simulated }: RevenueChartProps) {
  return (
    <section className="panel">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="eyebrow">Revenue</p>
          <h2 className="text-primary mt-2 text-xl font-semibold">Last 7 days</h2>
        </div>
        <span
          className={`badge w-fit transition duration-300 ${simulated ? 'badge-success' : ''}`}
        >
          {simulated ? 'Simulation applied' : 'Baseline trend'}
        </span>
      </div>

      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ left: 4, right: 12, top: 12, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.42} />
                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--line)" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }}
              tickFormatter={(value) => `$${Number(value) / 1000}k`}
            />
            <Tooltip
              cursor={{ stroke: 'var(--accent)', strokeWidth: 1, strokeDasharray: '4 4' }}
              contentStyle={{
                background: 'var(--panel-raised)',
                border: '1px solid var(--line-strong)',
                borderRadius: 8,
                color: 'var(--fg)',
              }}
              formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue']}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="var(--accent)"
              strokeWidth={3}
              fill="url(#revenueGradient)"
              isAnimationActive
              animationDuration={650}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
