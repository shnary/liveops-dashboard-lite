import { FlaskConical, Split } from 'lucide-react';
import type { ExperimentSnapshot } from '../types';

interface ExperimentPlannerProps {
  experiments: ExperimentSnapshot[];
}

export function ExperimentPlanner({ experiments }: ExperimentPlannerProps) {
  return (
    <section className="panel">
      <div className="flex items-center gap-3">
        <span className="icon-badge">
          <FlaskConical className="h-5 w-5" />
        </span>
        <div>
          <p className="eyebrow">Experiments</p>
          <h2 className="text-primary text-xl font-semibold">Test planner</h2>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {experiments.map((experiment) => (
          <article key={experiment.id} className="panel-flat">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-primary font-semibold">{experiment.name}</h3>
                  <span className="badge badge-accent">{experiment.status}</span>
                  <span className={experiment.srmStatus === 'Clear' ? 'badge badge-success' : experiment.srmStatus === 'Watch' ? 'badge badge-warning' : 'badge badge-danger'}>
                    SRM {experiment.srmStatus}
                  </span>
                </div>
                <p className="text-secondary mt-2 text-sm leading-6">{experiment.decision}</p>
              </div>
              <span className="badge">{experiment.sampleSize.toLocaleString()} sample</span>
            </div>

            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-tertiary">Assignment</dt>
                <dd className="text-primary mt-1 font-semibold">{experiment.assignmentEvent}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Exposure</dt>
                <dd className="text-primary mt-1 font-semibold">{experiment.exposureEvent}</dd>
              </div>
              <div>
                <dt className="text-tertiary">Primary metric</dt>
                <dd className="text-primary mt-1 font-semibold">{experiment.primaryMetric}</dd>
              </div>
            </dl>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {experiment.variants.map((variant) => (
                <div key={variant.name} className="variant-row">
                  <div className="flex items-center gap-2">
                    <Split className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                    <p className="text-primary font-semibold">{variant.name}</p>
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-2 text-xs">
                    <span className="text-tertiary">Alloc.</span>
                    <span className="text-tertiary">Exposures</span>
                    <span className="text-tertiary">Conv.</span>
                    <span className="text-tertiary">RPU</span>
                    <span className="text-primary font-semibold">{variant.allocation}%</span>
                    <span className="text-primary font-semibold">{variant.exposures.toLocaleString()}</span>
                    <span className="text-primary font-semibold">{variant.conversion.toFixed(1)}%</span>
                    <span className="text-primary font-semibold">${variant.revenuePerUser.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
