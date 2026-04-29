import { Activity, CheckCircle2 } from 'lucide-react';
import type { LiveEvent } from '../types';

interface ActiveEventsListProps {
  events: LiveEvent[];
}

export function ActiveEventsList({ events }: ActiveEventsListProps) {
  const activeEvents = events.filter((event) => event.status === 'enabled');

  return (
    <section className="panel">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Now Running</p>
          <h2 className="text-primary mt-2 text-xl font-semibold">Active events</h2>
        </div>
        <span className="icon-badge icon-success">
          <Activity className="h-5 w-5" />
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {activeEvents.length > 0 ? (
          activeEvents.map((event) => (
            <div key={event.key} className="panel-flat flex items-start gap-3" style={{ borderColor: 'color-mix(in oklch, var(--success) 28%, var(--line))' }}>
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--success)' }} />
              <div className="min-w-0">
                <h3 className="text-primary font-semibold">{event.label}</h3>
                <p className="text-secondary mt-1 text-sm leading-6">{event.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="badge">{event.rollout}% rollout</span>
                  <span className="badge badge-success">+{event.projectedLift.toFixed(1)}% lift</span>
                </div>
                <p className="text-tertiary mt-3 text-xs leading-5">
                  Keys: {event.configKeys.join(', ')}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="panel-flat text-secondary text-sm leading-6">
            No live events are active. Use the control panel to enable a promotion.
          </div>
        )}
      </div>
    </section>
  );
}
