import { useMemo, useState } from 'react';
import { GitCompare, History, RotateCcw } from 'lucide-react';
import type { AuditEntry } from '../types';

interface AuditTrailProps {
  entries: AuditEntry[];
}

const severityClass: Record<AuditEntry['severity'], string> = {
  info: 'badge-accent',
  success: 'badge-success',
  warning: 'badge-warning',
};

export function AuditTrail({ entries }: AuditTrailProps) {
  const [filter, setFilter] = useState<AuditEntry['entityType'] | 'all'>('all');
  const filteredEntries = useMemo(
    () => entries.filter((entry) => filter === 'all' || entry.entityType === filter),
    [entries, filter],
  );

  return (
    <section className="panel">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="icon-badge icon-warning">
            <History className="h-5 w-5" />
          </span>
          <div>
            <p className="eyebrow">Governance</p>
            <h2 className="text-primary text-xl font-semibold">Audit and restore history</h2>
          </div>
        </div>
        <select className="field min-w-44" value={filter} onChange={(event) => setFilter(event.target.value as AuditEntry['entityType'] | 'all')} aria-label="Audit filter">
          <option value="all">All entities</option>
          <option value="campaign">Campaigns</option>
          <option value="player">Players</option>
          <option value="offer">Offers</option>
          <option value="experiment">Experiments</option>
          <option value="workspace">Workspace</option>
          <option value="data">Data</option>
        </select>
      </div>

      <div className="mt-5 space-y-3">
        {filteredEntries.slice(0, 8).map((entry) => (
          <article key={entry.id} className="panel-flat">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-primary font-semibold">{entry.action}</h3>
                  <span className={`badge w-fit ${severityClass[entry.severity]}`}>{entry.severity}</span>
                  <span className="badge">{entry.entityType}</span>
                </div>
                <p className="text-tertiary mt-1 text-xs">{entry.time} by {entry.actor}</p>
              </div>
              <span className="badge">{entry.entityId}</span>
            </div>
            <p className="text-secondary mt-3 text-sm leading-6">{entry.detail}</p>
            <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-3">
              <div>
                <dt className="text-tertiary">Reason</dt>
                <dd className="text-primary mt-1 font-semibold">{entry.reason}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Approval</dt>
                <dd className="text-primary mt-1 font-semibold">{entry.approval}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Diff</dt>
                <dd className="text-primary mt-1 font-semibold">{entry.before || 'n/a'} to {entry.after || 'n/a'}</dd>
              </div>
            </dl>
            {entry.before || entry.after ? (
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className="secondary-button">
                  <GitCompare className="h-4 w-4" />
                  Preview Diff
                </button>
                <button type="button" className="secondary-button">
                  <RotateCcw className="h-4 w-4" />
                  Restore Snapshot
                </button>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
