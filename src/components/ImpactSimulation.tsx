import { Zap } from 'lucide-react';

interface ImpactSimulationProps {
  simulated: boolean;
  onSimulate: () => void;
  onReset: () => void;
}

export function ImpactSimulation({ simulated, onSimulate, onReset }: ImpactSimulationProps) {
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
        Model a short promotional lift from active live events and preview the revenue spike.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onSimulate}
          className="primary-button flex-1"
        >
          <Zap className="h-4 w-4" />
          Simulate Event Impact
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
          borderColor: simulated ? 'color-mix(in oklch, var(--success) 34%, var(--line))' : 'var(--line)',
          background: simulated ? 'color-mix(in oklch, var(--success) 10%, var(--panel-muted))' : 'var(--panel-muted)',
        }}
      >
        <p className="text-secondary text-sm font-medium">Projected lift</p>
        <p className="mt-2 text-3xl font-semibold transition duration-500" style={{ color: simulated ? 'var(--success)' : 'var(--fg)' }}>
          {simulated ? '+66.4%' : '+0.0%'}
        </p>
      </div>
    </section>
  );
}
