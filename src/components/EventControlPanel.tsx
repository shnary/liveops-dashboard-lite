import { RadioTower } from 'lucide-react';
import { ToggleSwitch } from './ToggleSwitch';
import type { LiveEvent } from '../types';

interface EventControlPanelProps {
  events: LiveEvent[];
  onToggle: (key: LiveEvent['key']) => void;
}

export function EventControlPanel({ events, onToggle }: EventControlPanelProps) {
  return (
    <section className="panel">
      <div className="flex items-center gap-3">
        <span className="icon-badge">
          <RadioTower className="h-5 w-5" />
        </span>
        <div>
          <p className="eyebrow">Control Panel</p>
          <h2 className="text-primary text-xl font-semibold">Live events</h2>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {events.map((event) => {
          const enabled = event.status === 'enabled';

          return (
            <div key={event.key} className="panel-flat">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-primary font-semibold">{event.label}</h3>
                  <p className="text-secondary mt-1 text-sm leading-6">{event.description}</p>
                </div>
                <ToggleSwitch checked={enabled} label={`Toggle ${event.label}`} onChange={() => onToggle(event.key)} />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 text-xs">
                <span className="badge">
                  {event.audience}
                </span>
                <span className="font-semibold" style={{ color: enabled ? 'var(--success)' : 'var(--fg-subtle)' }}>
                  {enabled ? 'Enabled' : 'Disabled'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
