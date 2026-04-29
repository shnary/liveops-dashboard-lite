import { CalendarDays, GitCompare, Globe2 } from 'lucide-react';
import type { LiveEvent } from '../types';

interface EventCalendarProps {
  events: LiveEvent[];
}

function hasConfigConflict(event: LiveEvent, events: LiveEvent[]) {
  return events.some((candidate) => (
    candidate.key !== event.key
    && ['Live', 'Scheduled', 'Paused'].includes(candidate.status)
    && ['Live', 'Scheduled', 'Paused', 'Draft'].includes(event.status)
    && candidate.configKeys.some((key) => event.configKeys.includes(key))
  ));
}

export function EventCalendar({ events }: EventCalendarProps) {
  return (
    <section className="panel">
      <div className="flex items-center gap-3">
        <span className="icon-badge">
          <CalendarDays className="h-5 w-5" />
        </span>
        <div>
          <p className="eyebrow">Calendar</p>
          <h2 className="text-primary text-xl font-semibold">LiveOps portfolio</h2>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--line)' }}>
              <th className="table-heading">Campaign</th>
              <th className="table-heading">Window</th>
              <th className="table-heading">Audience</th>
              <th className="table-heading">Regions</th>
              <th className="table-heading">Owner</th>
              <th className="table-heading">Warnings</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              const conflict = hasConfigConflict(event, events);
              const missingReadiness = event.readinessIssues.length > 0;

              return (
                <tr key={event.key} className="border-b last:border-b-0" style={{ borderColor: 'var(--line)' }}>
                  <td className="py-3 pr-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-primary font-semibold">{event.label}</span>
                      <span className="text-tertiary text-xs">{event.status} / {event.priority}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-secondary">{event.startsAt} to {event.endsAt}</td>
                  <td className="py-3 pr-4 text-secondary">{event.audience}</td>
                  <td className="py-3 pr-4">
                    <span className="badge">
                      <Globe2 className="h-3.5 w-3.5" />
                      {event.regions.join(', ')}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-secondary">{event.owner}</td>
                  <td className="py-3">
                    <div className="flex flex-wrap gap-2">
                      {conflict ? (
                        <span className="badge badge-warning">
                          <GitCompare className="h-3.5 w-3.5" />
                          config overlap
                        </span>
                      ) : null}
                      {missingReadiness ? <span className="badge badge-warning">{event.readinessIssues.length} readiness</span> : null}
                      {!conflict && !missingReadiness ? <span className="badge badge-success">clear</span> : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
