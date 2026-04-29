import { Zap } from 'lucide-react';
import type { LiveEvent } from '../types';

interface ImpactSimulationProps {
  forecastEnabled: boolean;
  activeEvents: LiveEvent[];
  onForecast: () => void;
  onReset: () => void;
}

export function ImpactSimulation({ forecastEnabled, activeEvents, onForecast, onReset }: ImpactSimulationProps) {
  const projectedLift = activeEvents.reduce((total, event) => total + event.projectedLift * (event.rollout / 100), 0);

  return (
    <section className="panel">
      <div className="flex items-center gap-3">
        <span className="icon-badge icon-danger">
          <Zap className="h-5 w-5" />
        </span>
        <div>
          <p className="eyebrow">Forecast</p>
          <h2 className="text-primary text-xl font-semibold">Event impact</h2>
        </div>
      </div>

      <p className="text-secondary mt-4 text-sm leading-6">
        Forecast the revenue effect of active events using rollout percentage and event lift estimates.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onForecast}
          className="primary-button flex-1"
        >
          <Zap className="h-4 w-4" />
          Apply Forecast
        </button>
        <button
          type="button"
          onClick={onReset}
          className="secondary-button"
        >
          Reset
        </button>
      </div>

      <div
        className="panel-flat mt-5 transition duration-500"
        style={{
          borderColor: forecastEnabled ? 'color-mix(in oklch, var(--success) 34%, var(--line))' : 'var(--line)',
          background: forecastEnabled ? 'color-mix(in oklch, var(--success) 10%, var(--panel-muted))' : 'var(--panel-muted)',
        }}
      >
        <p className="text-secondary text-sm font-medium">Projected active-event lift</p>
        <p className="mt-2 text-3xl font-semibold transition duration-500" style={{ color: forecastEnabled ? 'var(--success)' : 'var(--fg)' }}>
          +{projectedLift.toFixed(1)}%
        </p>
        <p className="text-tertiary mt-2 text-xs leading-5">
          {activeEvents.length} active event{activeEvents.length === 1 ? '' : 's'} included.
        </p>
      </div>
    </section>
  );
}
