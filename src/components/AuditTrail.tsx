import { History } from 'lucide-react';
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
  return (
    <section className="panel">
      <div className="flex items-center gap-3">
        <span className="icon-badge icon-warning">
          <History className="h-5 w-5" />
        </span>
        <div>
          <p className="eyebrow">Governance</p>
          <h2 className="text-primary text-xl font-semibold">Audit trail</h2>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {entries.slice(0, 6).map((entry) => (
          <article key={entry.id} className="panel-flat">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-primary font-semibold">{entry.action}</h3>
                <p className="text-tertiary mt-1 text-xs">{entry.time} by {entry.actor}</p>
              </div>
              <span className={`badge w-fit ${severityClass[entry.severity]}`}>{entry.severity}</span>
            </div>
            <p className="text-secondary mt-3 text-sm leading-6">{entry.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
