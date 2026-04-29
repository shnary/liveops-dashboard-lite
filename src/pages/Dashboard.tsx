import { useEffect, useMemo, useState } from 'react';
import { Gauge, RotateCcw, ServerCog } from 'lucide-react';
import { ActiveEventsList } from '../components/ActiveEventsList';
import { AuditTrail } from '../components/AuditTrail';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EventControlPanel } from '../components/EventControlPanel';
import { ImpactSimulation } from '../components/ImpactSimulation';
import { MetricCard } from '../components/MetricCard';
import { PlayerLookup } from '../components/PlayerLookup';
import { RevenueChart } from '../components/RevenueChart';
import { SegmentOverview } from '../components/SegmentOverview';
import { ThemeToggle } from '../components/ThemeToggle';
import { createAuditEntry, loadOperationsState, resetOperationsState, saveOperationsState } from '../data/operationsStore';
import type { LiveEvent, OperationsState, Player, RevenuePoint } from '../types';

type Theme = 'dark' | 'light';

function getInitialTheme(): Theme {
  const storedTheme = window.localStorage.getItem('liveops-theme');

  if (storedTheme === 'dark' || storedTheme === 'light') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function Dashboard() {
  const [operations, setOperations] = useState<OperationsState>(loadOperationsState);
  const [forecastEnabled, setForecastEnabled] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [eventToggleRequest, setEventToggleRequest] = useState<LiveEvent | null>(null);
  const [resetRequested, setResetRequested] = useState(false);

  const activeEvents = useMemo(() => operations.events.filter((event) => event.status === 'enabled'), [operations.events]);
  const projectedLift = useMemo(
    () => activeEvents.reduce((total, event) => total + event.projectedLift * (event.rollout / 100), 0),
    [activeEvents],
  );
  const revenueData = useMemo(
    () =>
      operations.revenue.map((point): RevenuePoint & { forecastRevenue?: number } => ({
        ...point,
        forecastRevenue: forecastEnabled ? Math.round(point.revenue * (1 + projectedLift / 100)) : undefined,
      })),
    [forecastEnabled, operations.revenue, projectedLift],
  );

  useEffect(() => {
    saveOperationsState(operations);
  }, [operations]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem('liveops-theme', theme);
  }, [theme]);

  const handleToggleEvent = (key: LiveEvent['key']) => {
    setOperations((current) => {
      const target = current.events.find((event) => event.key === key);

      if (!target) {
        return current;
      }

      const nextStatus = target.status === 'enabled' ? 'disabled' : 'enabled';

      return {
        ...current,
        events: current.events.map((event) => (
          event.key === key ? { ...event, status: nextStatus } : event
        )),
        auditLog: [
          createAuditEntry(
            nextStatus === 'enabled' ? 'Enabled event' : 'Disabled event',
            `${target.label} changed to ${nextStatus} for ${target.audience}.`,
            nextStatus === 'enabled' ? 'success' : 'warning',
          ),
          ...current.auditLog,
        ],
      };
    });
  };

  const handleReviewPlayer = (player: Player) => {
    setOperations((current) => ({
      ...current,
      auditLog: [
        createAuditEntry('Reviewed player', `${player.id} (${player.displayName}) reviewed from Support Desk.`, 'info'),
        ...current.auditLog,
      ],
    }));
  };

  const handleResetWorkspace = () => {
    setOperations(resetOperationsState());
    setForecastEnabled(false);
    setResetRequested(false);
  };

  const requestedNextStatus = eventToggleRequest?.status === 'enabled' ? 'disabled' : 'enabled';

  return (
    <main className="app-shell">
      <div className="shell-frame">
        <header className="flex flex-col justify-between gap-5 border-b pb-6 lg:flex-row lg:items-center" style={{ borderColor: 'var(--line)' }}>
          <div>
            <div className="badge badge-accent">
              <Gauge className="h-4 w-4" />
              Studio LiveOps
            </div>
            <h1 className="text-primary mt-4 text-3xl font-semibold tracking-normal sm:text-4xl">LiveOps Dashboard Lite</h1>
            <p className="text-secondary mt-3 max-w-2xl text-base leading-7">
              Monitor revenue, publish targeted events, inspect player state, and keep a local audit trail.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="panel-raised min-w-44">
              <p className="eyebrow">Environment</p>
              <p className="text-primary mt-1 font-semibold">Local workspace</p>
            </div>
            <div className="panel-raised min-w-44">
              <p className="eyebrow">Data source</p>
              <p className="text-primary mt-1 font-semibold">Seeded local state</p>
            </div>
            <ThemeToggle theme={theme} onToggle={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))} />
          </div>
        </header>

        <section className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="panel-flat flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="icon-badge icon-success">
                <ServerCog className="h-5 w-5" />
              </span>
              <div>
                <p className="text-primary font-semibold">Operations health is clear</p>
                <p className="text-secondary mt-1 text-sm">
                  {activeEvents.length} events running, {operations.players.length} support records indexed, {operations.auditLog.length} audit entries stored.
                </p>
              </div>
            </div>
          </div>
          <button type="button" className="secondary-button" onClick={() => setResetRequested(true)}>
            <RotateCcw className="h-4 w-4" />
            Reset Workspace
          </button>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {operations.metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </section>

        <section className="mt-6 grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(360px,0.75fr)]">
          <div className="min-w-0 space-y-6">
            <RevenueChart data={revenueData} forecastEnabled={forecastEnabled} />
            <div className="grid min-w-0 gap-6 lg:grid-cols-2">
              <ActiveEventsList events={operations.events} />
              <ImpactSimulation
                forecastEnabled={forecastEnabled}
                activeEvents={activeEvents}
                onForecast={() => setForecastEnabled(true)}
                onReset={() => setForecastEnabled(false)}
              />
            </div>
            <SegmentOverview segments={operations.segments} />
          </div>

          <div className="min-w-0 space-y-6">
            <EventControlPanel events={operations.events} onToggle={setEventToggleRequest} />
            <PlayerLookup players={operations.players} onReviewPlayer={handleReviewPlayer} />
            <AuditTrail entries={operations.auditLog} />
          </div>
        </section>
      </div>

      {eventToggleRequest ? (
        <ConfirmDialog
          title={`${requestedNextStatus === 'enabled' ? 'Enable' : 'Disable'} ${eventToggleRequest.label}?`}
          description="This changes the local event state and records the action in the audit trail."
          confirmLabel={requestedNextStatus === 'enabled' ? 'Enable Event' : 'Disable Event'}
          onCancel={() => setEventToggleRequest(null)}
          onConfirm={() => {
            handleToggleEvent(eventToggleRequest.key);
            setEventToggleRequest(null);
          }}
        >
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-tertiary">Next status</dt>
              <dd className="text-primary mt-1 font-semibold capitalize">{requestedNextStatus}</dd>
            </div>
            <div>
              <dt className="text-tertiary">Rollout</dt>
              <dd className="text-primary mt-1 font-semibold">{eventToggleRequest.rollout}%</dd>
            </div>
            <div>
              <dt className="text-tertiary">Audience</dt>
              <dd className="text-primary mt-1 font-semibold">{eventToggleRequest.audience}</dd>
            </div>
            <div>
              <dt className="text-tertiary">Config keys</dt>
              <dd className="text-primary mt-1 font-semibold">{eventToggleRequest.configKeys.join(', ')}</dd>
            </div>
          </dl>
        </ConfirmDialog>
      ) : null}

      {resetRequested ? (
        <ConfirmDialog
          title="Reset workspace?"
          description="This restores the seeded operations state, clears local event changes, resets the forecast view, and replaces local audit entries."
          confirmLabel="Reset Workspace"
          tone="danger"
          onCancel={() => setResetRequested(false)}
          onConfirm={handleResetWorkspace}
        />
      ) : null}
    </main>
  );
}
