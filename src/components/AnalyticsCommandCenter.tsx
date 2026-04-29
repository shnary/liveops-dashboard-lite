import { Activity, BarChart3, DatabaseZap, LineChart, ReceiptText } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  CohortRetention,
  DailyKpiSnapshot,
  DataQualityStatus,
  EconomyLedgerAggregate,
  FunnelStepAggregate,
  MonetizationAggregate,
} from '../types';

interface AnalyticsCommandCenterProps {
  kpis: DailyKpiSnapshot[];
  cohorts: CohortRetention[];
  economy: EconomyLedgerAggregate[];
  monetization: MonetizationAggregate[];
  funnels: FunnelStepAggregate[];
  dataQuality: DataQualityStatus[];
}

export function AnalyticsCommandCenter({ kpis, cohorts, economy, monetization, funnels, dataQuality }: AnalyticsCommandCenterProps) {
  const latest = kpis[kpis.length - 1];
  const offerFunnel = funnels.filter((step) => step.funnelId === 'offer');

  return (
    <section className="panel">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-center gap-3">
          <span className="icon-badge">
            <BarChart3 className="h-5 w-5" />
          </span>
          <div>
            <p className="eyebrow">Analytics</p>
            <h2 className="text-primary text-xl font-semibold">Health and data quality</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="mini-stat">
            <p className="text-tertiary text-xs">ARPDAU</p>
            <p className="text-primary mt-1 font-semibold">${latest.arpdau.toFixed(2)}</p>
          </div>
          <div className="mini-stat">
            <p className="text-tertiary text-xs">ARPPU</p>
            <p className="text-primary mt-1 font-semibold">${latest.arppu.toFixed(2)}</p>
          </div>
          <div className="mini-stat">
            <p className="text-tertiary text-xs">Payer conv.</p>
            <p className="text-primary mt-1 font-semibold">{latest.payerConversion.toFixed(2)}%</p>
          </div>
          <div className="mini-stat">
            <p className="text-tertiary text-xs">Freshness</p>
            <p className="text-primary mt-1 font-semibold">{latest.dataFreshnessMinutes}m</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)]">
        <div className="analytics-chart">
          <div className="mb-4 flex items-center gap-2">
            <LineChart className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <h3 className="text-primary font-semibold">Revenue, retention, and crashes</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={kpis} margin={{ left: 4, right: 12, top: 8, bottom: 0 }}>
                <CartesianGrid stroke="var(--line)" vertical={false} />
                <XAxis dataKey="date" tickFormatter={(value) => String(value).slice(5)} axisLine={false} tickLine={false} tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'var(--panel-raised)', border: '1px solid var(--line-strong)', borderRadius: 8, color: 'var(--fg)' }} />
                <Area type="monotone" dataKey="revenue" stroke="var(--accent)" strokeWidth={2} fill="color-mix(in oklch, var(--accent) 18%, transparent)" />
                <Area type="monotone" dataKey="d1" stroke="var(--success)" strokeWidth={2} fill="transparent" />
                <Area type="monotone" dataKey="crashFreeUsers" stroke="var(--warning)" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="analytics-chart">
          <div className="mb-4 flex items-center gap-2">
            <ReceiptText className="h-4 w-4" style={{ color: 'var(--success)' }} />
            <h3 className="text-primary font-semibold">Monetization mix</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monetization} layout="vertical" margin={{ left: 18, right: 12, top: 8, bottom: 0 }}>
                <CartesianGrid stroke="var(--line)" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="label" width={120} tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--panel-raised)', border: '1px solid var(--line-strong)', borderRadius: 8, color: 'var(--fg)' }} />
                <Bar dataKey="netRevenue" fill="var(--success)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="analytics-block">
          <div className="mb-3 flex items-center gap-2">
            <DatabaseZap className="h-4 w-4" style={{ color: 'var(--warning)' }} />
            <h3 className="text-primary font-semibold">Data quality</h3>
          </div>
          <div className="space-y-3">
            {dataQuality.map((source) => (
              <div key={source.source} className="compact-row">
                <div>
                  <p className="text-primary font-semibold">{source.source}</p>
                  <p className="text-tertiary text-xs">{source.freshnessMinutes}m fresh, {source.schemaErrors} schema errors</p>
                </div>
                <span className={source.status === 'healthy' ? 'badge badge-success' : 'badge badge-warning'}>{source.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-block">
          <div className="mb-3 flex items-center gap-2">
            <Activity className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <h3 className="text-primary font-semibold">Offer funnel</h3>
          </div>
          <div className="space-y-3">
            {offerFunnel.map((step) => (
              <div key={step.step}>
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-secondary">{step.step}</span>
                  <span className="text-primary font-semibold">{step.conversion.toFixed(1)}%</span>
                </div>
                <div className="meter mt-2">
                  <span style={{ width: `${Math.max(4, step.conversion)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-block">
          <h3 className="text-primary font-semibold">Economy balance</h3>
          <div className="mt-3 space-y-3">
            {economy.map((row) => (
              <div key={`${row.currency}-${row.source}`} className="compact-row">
                <div>
                  <p className="text-primary font-semibold">{row.currency} / {row.source}</p>
                  <p className="text-tertiary text-xs">Net {row.netChange.toLocaleString()}, p90 {row.p90Balance.toLocaleString()}</p>
                </div>
                <span className={row.netChange > 1000000 ? 'badge badge-warning' : 'badge badge-success'}>{row.sink}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--line)' }}>
              <th className="table-heading">Cohort</th>
              <th className="table-heading">Segment</th>
              <th className="table-heading">Platform</th>
              <th className="table-heading">D1</th>
              <th className="table-heading">D7</th>
              <th className="table-heading">D30</th>
            </tr>
          </thead>
          <tbody>
            {cohorts.map((cohort) => (
              <tr key={`${cohort.installDate}-${cohort.country}-${cohort.platform}`} className="border-b last:border-b-0" style={{ borderColor: 'var(--line)' }}>
                <td className="py-3 pr-4 text-primary font-semibold">{cohort.installDate}</td>
                <td className="py-3 pr-4 text-secondary">{cohort.segment}</td>
                <td className="py-3 pr-4 text-secondary">{cohort.country} / {cohort.platform}</td>
                <td className="py-3 pr-4 text-secondary">{cohort.d1.toFixed(1)}%</td>
                <td className="py-3 pr-4 text-secondary">{cohort.d7.toFixed(1)}%</td>
                <td className="py-3 pr-4 text-secondary">{cohort.d30.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
