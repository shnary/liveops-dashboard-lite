import { Activity, CheckCircle2, ShieldAlert } from 'lucide-react';
import type { LiveEvent } from '../types';

interface ActiveEventsListProps {
  events: LiveEvent[];
}

export function ActiveEventsList({ events }: ActiveEventsListProps) {
  const activeEvents = events.filter((event) => ['Live', 'Scheduled', 'Paused'].includes(event.status));

  return (
    <section className="panel">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Now Running</p>
          <h2 className="text-primary mt-2 text-xl font-semibold">Campaign state</h2>
        </div>
        <span className="icon-badge icon-success">
          <Activity className="h-5 w-5" />
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {activeEvents.length > 0 ? (
          activeEvents.map((event) => {
            const guardrailRisk = event.guardrails.some((guardrail) => guardrail.status !== 'healthy');

            return (
              <article
                key={event.key}
                className="panel-flat flex items-start gap-3"
                style={{ borderColor: event.status === 'Live' ? 'color-mix(in oklch, var(--success) 28%, var(--line))' : 'var(--line)' }}
              >
                {guardrailRisk ? (
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--warning)' }} />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--success)' }} />
                )}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-primary font-semibold">{event.label}</h3>
                    <span className={event.status === 'Live' ? 'badge badge-success' : 'badge badge-warning'}>{event.status}</span>
                  </div>
                  <p className="text-secondary mt-1 text-sm leading-6">{event.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="badge">{event.rollout}% rollout</span>
                    <span className="badge">{event.audience}</span>
                    <span className="badge badge-success">+{event.projectedLift.toFixed(1)}% expected</span>
                  </div>
                  <p className="text-tertiary mt-3 text-xs leading-5">
                    Keys: {event.configKeys.join(', ')}
                  </p>
                </div>
              </article>
            );
          })
        ) : (
          <div className="panel-flat text-secondary text-sm leading-6">
            No campaign is active. Move an approved campaign to Scheduled, then Live.
          </div>
        )}
      </div>
    </section>
  );
}
