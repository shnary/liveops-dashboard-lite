import { AlertTriangle, CheckCircle2, Pause, RadioTower, RotateCcw, ShieldCheck } from 'lucide-react';
import type { CampaignStatus, LiveEvent } from '../types';

interface EventControlPanelProps {
  events: LiveEvent[];
  onChangeStatus: (event: LiveEvent, status: CampaignStatus) => void;
}

const statusClass: Record<CampaignStatus, string> = {
  Draft: 'badge',
  Simulated: 'badge-accent',
  Approved: 'badge-accent',
  Scheduled: 'badge-warning',
  Live: 'badge-success',
  Paused: 'badge-warning',
  Ended: 'badge',
  RolledBack: 'badge-danger',
};

function getNextStatus(event: LiveEvent): CampaignStatus {
  if (event.status === 'Draft') {
    return 'Simulated';
  }
  if (event.status === 'Simulated') {
    return 'Approved';
  }
  if (event.status === 'Approved') {
    return 'Scheduled';
  }
  if (event.status === 'Scheduled') {
    return 'Live';
  }
  if (event.status === 'Paused') {
    return 'Live';
  }
  return event.status;
}

function canAdvance(event: LiveEvent) {
  return !['Live', 'Ended', 'RolledBack'].includes(event.status);
}

function getAdvanceLabel(event: LiveEvent, nextStatus: CampaignStatus) {
  if (event.status === 'Live' || event.status === 'Ended' || event.status === 'RolledBack') {
    return event.status;
  }

  if (event.status === 'Paused') {
    return 'Resume';
  }

  return `Stage: ${nextStatus}`;
}

export function EventControlPanel({ events, onChangeStatus }: EventControlPanelProps) {
  return (
    <section className="panel">
      <div className="flex items-center gap-3">
        <span className="icon-badge">
          <RadioTower className="h-5 w-5" />
        </span>
        <div>
          <p className="eyebrow">Control Panel</p>
          <h2 className="text-primary text-xl font-semibold">Staged campaigns</h2>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {events.map((event) => {
          const nextStatus = getNextStatus(event);
          const advanceDisabled = !canAdvance(event) || event.readinessIssues.length > 0;

          return (
            <article key={event.key} className="panel-flat">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-primary font-semibold">{event.label}</h3>
                    <span className={`badge ${statusClass[event.status]}`}>{event.status}</span>
                    <span className="badge">{event.priority}</span>
                  </div>
                  <p className="text-secondary mt-2 text-sm leading-6">{event.description}</p>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-tertiary">Window</dt>
                  <dd className="text-primary mt-1 font-semibold">{event.startsAt} to {event.endsAt}</dd>
                </div>
                <div>
                  <dt className="text-tertiary">Rollout</dt>
                  <dd className="text-primary mt-1 font-semibold">{event.rollout}% of {event.audienceSize.toLocaleString()}</dd>
                </div>
                <div>
                  <dt className="text-tertiary">Owner</dt>
                  <dd className="text-primary mt-1 font-semibold">{event.owner}</dd>
                </div>
                <div>
                  <dt className="text-tertiary">Rollback</dt>
                  <dd className="text-primary mt-1 font-semibold">{event.rollbackTarget || 'Missing'}</dd>
                </div>
              </dl>

              <div className="mt-4 grid gap-3">
                <div className="config-diff">
                  {event.configChanges.slice(0, 2).map((change) => (
                    <div key={change.key} className="config-diff-row">
                      <span className="text-tertiary">{change.key}</span>
                      <span className="text-primary font-semibold">{change.before}</span>
                      <span className="text-tertiary">to</span>
                      <span className="text-primary font-semibold">{change.after}</span>
                    </div>
                  ))}
                </div>

                {event.readinessIssues.length > 0 ? (
                  <div className="alert-row alert-warning">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>{event.readinessIssues.join(', ')}</span>
                  </div>
                ) : (
                  <div className="alert-row alert-success">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Ready for the next staged action.</span>
                  </div>
                )}
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                <button
                  type="button"
                  className="primary-button text-sm"
                  disabled={advanceDisabled}
                  onClick={() => onChangeStatus(event, nextStatus)}
                >
                  <ShieldCheck className="h-4 w-4" />
                  {getAdvanceLabel(event, nextStatus)}
                </button>
                <button
                  type="button"
                  className="secondary-button text-sm"
                  disabled={event.status !== 'Live'}
                  onClick={() => onChangeStatus(event, 'Paused')}
                >
                  <Pause className="h-4 w-4" />
                  Pause
                </button>
                <button
                  type="button"
                  className="danger-button text-sm"
                  disabled={!['Live', 'Paused'].includes(event.status)}
                  onClick={() => onChangeStatus(event, 'RolledBack')}
                >
                  <RotateCcw className="h-4 w-4" />
                  Rollback
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
