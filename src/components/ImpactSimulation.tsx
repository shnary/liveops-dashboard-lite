import { TrendingUp, Zap } from 'lucide-react';
import type { LiveEvent } from '../types';

interface ImpactSimulationProps {
  forecastEnabled: boolean;
  activeEvents: LiveEvent[];
  onForecast: () => void;
  onReset: () => void;
}

export function ImpactSimulation({ forecastEnabled, activeEvents, onForecast, onReset }: ImpactSimulationProps) {
  const expected = activeEvents.reduce((total, event) => total + event.projectedRange.expected * (event.rollout / 100), 0);
  const best = activeEvents.reduce((total, event) => total + event.projectedRange.best * (event.rollout / 100), 0);
  const worst = activeEvents.reduce((total, event) => total + event.projectedRange.worst * (event.rollout / 100), 0);
  const exposedAudience = activeEvents.reduce((total, event) => total + Math.round(event.audienceSize * (event.rollout / 100)), 0);
  const guardrailRisks = activeEvents.flatMap((event) => event.guardrails.filter((guardrail) => guardrail.status !== 'healthy'));

  return (
    <section className="panel">
      <div className="flex items-center gap-3">
        <span className="icon-badge icon-danger">
          <Zap className="h-5 w-5" />
        </span>
        <div>
          <p className="eyebrow">Forecast</p>
          <h2 className="text-primary text-xl font-semibold">Scenario readout</h2>
        </div>
      </div>

      <p className="text-secondary mt-4 text-sm leading-6">
        Compare baseline revenue with active campaign lift, audience exposure, and guardrail risk.
      </p>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="mini-stat">
          <p className="text-tertiary text-xs">Worst</p>
          <p className="text-primary mt-1 font-semibold">+{worst.toFixed(1)}%</p>
        </div>
        <div className="mini-stat">
          <p className="text-tertiary text-xs">Expected</p>
          <p className="text-primary mt-1 font-semibold">+{expected.toFixed(1)}%</p>
        </div>
        <div className="mini-stat">
          <p className="text-tertiary text-xs">Best</p>
          <p className="text-primary mt-1 font-semibold">+{best.toFixed(1)}%</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={onForecast} className="primary-button flex-1">
          <TrendingUp className="h-4 w-4" />
          Apply Forecast
        </button>
        <button type="button" onClick={onReset} className="secondary-button">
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
        <p className="text-secondary text-sm font-medium">Forecast scope</p>
        <p className="mt-2 text-3xl font-semibold transition duration-500" style={{ color: forecastEnabled ? 'var(--success)' : 'var(--fg)' }}>
          {exposedAudience.toLocaleString()}
        </p>
        <p className="text-tertiary mt-2 text-xs leading-5">
          Exposed players across {activeEvents.length} live campaign{activeEvents.length === 1 ? '' : 's'}.
        </p>
        {guardrailRisks.length > 0 ? (
          <div className="alert-row alert-warning mt-4">
            <span>{guardrailRisks.map((guardrail) => guardrail.metric).join(', ')} needs watch.</span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
