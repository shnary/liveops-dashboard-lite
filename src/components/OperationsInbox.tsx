import { AlertCircle, Bell, CheckCircle2, Clock, ShieldAlert } from 'lucide-react';
import type { LiveOpsAlert } from '../types';

interface OperationsInboxProps {
  alerts: LiveOpsAlert[];
}

const severityIcon = {
  info: Bell,
  warning: Clock,
  critical: ShieldAlert,
};

const severityClass = {
  info: 'badge-accent',
  warning: 'badge-warning',
  critical: 'badge-danger',
};

const severityColor = {
  info: 'var(--accent)',
  warning: 'var(--warning)',
  critical: 'var(--danger)',
};

export function OperationsInbox({ alerts }: OperationsInboxProps) {
  const openAlerts = alerts.filter((alert) => alert.status !== 'resolved');
  const criticalCount = openAlerts.filter((alert) => alert.severity === 'critical').length;

  return (
    <section className="panel command-strip">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span className="icon-badge icon-warning">
              <AlertCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="eyebrow">Operations Inbox</p>
              <h2 className="text-primary text-xl font-semibold">Action queue</h2>
            </div>
          </div>
          <p className="text-secondary mt-3 max-w-3xl text-sm leading-6">
            Open rollout, analytics, compliance, and support items that need operator attention.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="mini-stat">
            <p className="text-tertiary text-xs">Open</p>
            <p className="text-primary mt-1 text-xl font-semibold">{openAlerts.length}</p>
          </div>
          <div className="mini-stat">
            <p className="text-tertiary text-xs">Critical</p>
            <p className="mt-1 text-xl font-semibold" style={{ color: criticalCount > 0 ? 'var(--danger)' : 'var(--success)' }}>{criticalCount}</p>
          </div>
          <div className="mini-stat col-span-2 sm:col-span-1">
            <p className="text-tertiary text-xs">Status</p>
            <p className="text-primary mt-1 text-xl font-semibold">{criticalCount > 0 ? 'Investigate' : 'Clear'}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 xl:grid-cols-4">
        {openAlerts.map((alert) => {
          const Icon = severityIcon[alert.severity];

          return (
            <article key={alert.id} className="inbox-item">
              <div className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0" style={{ color: severityColor[alert.severity] }} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-primary font-semibold">{alert.title}</h3>
                    <span className={`badge ${severityClass[alert.severity]}`}>{alert.severity}</span>
                  </div>
                  <p className="text-secondary mt-2 text-sm leading-6">{alert.detail}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="badge">{alert.owner}</span>
                    <span className="badge">{alert.metric}</span>
                    <span className="badge">{alert.status}</span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
        {openAlerts.length === 0 ? (
          <div className="inbox-item xl:col-span-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--success)' }} />
              <p className="text-secondary text-sm">No open operator actions.</p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
