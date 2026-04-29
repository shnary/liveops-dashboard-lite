import { useEffect, useMemo, useState } from 'react';
import { Database, Gauge, RotateCcw, ServerCog } from 'lucide-react';
import { ActiveEventsList } from '../components/ActiveEventsList';
import { AnalyticsCommandCenter } from '../components/AnalyticsCommandCenter';
import { AuditTrail } from '../components/AuditTrail';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EventCalendar } from '../components/EventCalendar';
import { EventControlPanel } from '../components/EventControlPanel';
import { ExperimentPlanner } from '../components/ExperimentPlanner';
import { ImpactSimulation } from '../components/ImpactSimulation';
import { MetricCard } from '../components/MetricCard';
import { OfferOpsPanel } from '../components/OfferOpsPanel';
import { OperationsInbox } from '../components/OperationsInbox';
import { PlayerLookup } from '../components/PlayerLookup';
import { RevenueChart } from '../components/RevenueChart';
import { SegmentOverview } from '../components/SegmentOverview';
import { ThemeToggle } from '../components/ThemeToggle';
import { createAuditEntry, loadOperationsState, resetOperationsState, saveOperationsState } from '../data/operationsStore';
import type { CampaignStatus, LiveEvent, OperationsState, Player, RevenuePoint } from '../types';

type Theme = 'dark' | 'light';
type View = 'overview' | 'campaigns' | 'analytics' | 'support' | 'governance';

interface StatusRequest {
  event: LiveEvent;
  status: CampaignStatus;
}

const views: Array<{ id: View; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'campaigns', label: 'Campaigns' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'support', label: 'Support' },
  { id: 'governance', label: 'Governance' },
];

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
  const [statusRequest, setStatusRequest] = useState<StatusRequest | null>(null);
  const [resetRequested, setResetRequested] = useState(false);
  const [activeView, setActiveView] = useState<View>('overview');

  const activeEvents = useMemo(() => operations.events.filter((event) => event.status === 'Live'), [operations.events]);
  const projectedLift = useMemo(
    () => activeEvents.reduce((total, event) => total + event.projectedRange.expected * (event.rollout / 100), 0),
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
  const openAlerts = useMemo(() => operations.alerts.filter((alert) => alert.status !== 'resolved'), [operations.alerts]);

  useEffect(() => {
    saveOperationsState(operations);
  }, [operations]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem('liveops-theme', theme);
  }, [theme]);

  const handleChangeStatus = (target: LiveEvent, nextStatus: CampaignStatus) => {
    setOperations((current) => ({
      ...current,
      events: current.events.map((event) => (
        event.key === target.key ? { ...event, status: nextStatus } : event
      )),
      auditLog: [
        createAuditEntry(
          `Moved campaign to ${nextStatus}`,
          `${target.label} changed from ${target.status} to ${nextStatus}.`,
          nextStatus === 'RolledBack' || nextStatus === 'Paused' ? 'warning' : 'success',
          'campaign',
          target.key,
          nextStatus === 'RolledBack' ? `Rollback target: ${target.rollbackTarget || 'missing'}.` : target.approval.reason || 'Staged local workflow.',
          target.status,
          nextStatus,
        ),
        ...current.auditLog,
      ],
    }));
  };

  const handleReviewPlayer = (player: Player) => {
    setOperations((current) => ({
      ...current,
      auditLog: [
        createAuditEntry(
          'Reviewed player',
          `${player.id} (${player.displayName}) reviewed from Support Desk.`,
          'info',
          'player',
          player.id,
          player.riskFlags.length > 0 ? player.riskFlags.join(', ') : 'Routine support check.',
        ),
        ...current.auditLog,
      ],
    }));
  };

  const handleResetWorkspace = () => {
    setOperations(resetOperationsState());
    setForecastEnabled(false);
    setResetRequested(false);
    setActiveView('overview');
  };

  const renderView = () => {
    if (activeView === 'campaigns') {
      return (
        <section className="mt-6 grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(390px,0.8fr)]">
          <div className="min-w-0 space-y-6">
            <EventCalendar events={operations.events} />
            <OfferOpsPanel offers={operations.offers} />
          </div>
          <div className="min-w-0 space-y-6">
            <EventControlPanel events={operations.events} onChangeStatus={(event, status) => setStatusRequest({ event, status })} />
            <ExperimentPlanner experiments={operations.experiments} />
          </div>
        </section>
      );
    }

    if (activeView === 'analytics') {
      return (
        <section className="mt-6">
          <AnalyticsCommandCenter
            kpis={operations.kpiSnapshots}
            cohorts={operations.cohorts}
            economy={operations.economy}
            monetization={operations.monetization}
            funnels={operations.funnels}
            dataQuality={operations.dataQuality}
          />
        </section>
      );
    }

    if (activeView === 'support') {
      return (
        <section className="mt-6 grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(390px,0.8fr)]">
          <PlayerLookup players={operations.players} onReviewPlayer={handleReviewPlayer} />
          <SegmentOverview segments={operations.segments} />
        </section>
      );
    }

    if (activeView === 'governance') {
      return (
        <section className="mt-6 grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(390px,0.8fr)]">
          <AuditTrail entries={operations.auditLog} />
          <div className="space-y-6">
            <OperationsInbox alerts={operations.alerts} />
            <EventControlPanel events={operations.events} onChangeStatus={(event, status) => setStatusRequest({ event, status })} />
          </div>
        </section>
      );
    }

    return (
      <section className="mt-6 grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(380px,0.75fr)]">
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
          <AnalyticsCommandCenter
            kpis={operations.kpiSnapshots}
            cohorts={operations.cohorts}
            economy={operations.economy}
            monetization={operations.monetization}
            funnels={operations.funnels}
            dataQuality={operations.dataQuality}
          />
        </div>

        <div className="min-w-0 space-y-6">
          <EventControlPanel events={operations.events} onChangeStatus={(event, status) => setStatusRequest({ event, status })} />
          <PlayerLookup players={operations.players} onReviewPlayer={handleReviewPlayer} />
          <AuditTrail entries={operations.auditLog} />
        </div>
      </section>
    );
  };

  return (
    <main className="app-shell">
      <div className="shell-frame">
        <header className="flex flex-col justify-between gap-5 border-b pb-6 lg:flex-row lg:items-center" style={{ borderColor: 'var(--line)' }}>
          <div>
            <div className="badge badge-accent">
              <Gauge className="h-4 w-4" />
              Studio LiveOps
            </div>
            <h1 className="text-primary mt-4 text-3xl font-semibold tracking-normal sm:text-4xl">LiveOps Command Center</h1>
            <p className="text-secondary mt-3 max-w-2xl text-base leading-7">
              Plan campaigns, stage rollouts, watch analytics guardrails, and inspect support risk from local workspace data.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="panel-raised min-w-44">
              <p className="eyebrow">Environment</p>
              <p className="text-primary mt-1 font-semibold">Local workspace</p>
            </div>
            <div className="panel-raised min-w-44">
              <p className="eyebrow">Data source</p>
              <p className="text-primary mt-1 font-semibold">Seeded import model</p>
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
                <p className="text-primary font-semibold">Operator queue is active</p>
                <p className="text-secondary mt-1 text-sm">
                  {activeEvents.length} campaigns live, {openAlerts.length} open actions, {operations.dataQuality.length} data sources watched.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-secondary">
              <Database className="h-4 w-4" />
              {operations.rawEvents.length.toLocaleString()} raw event samples loaded
            </div>
          </div>
          <button type="button" className="secondary-button" onClick={() => setResetRequested(true)}>
            <RotateCcw className="h-4 w-4" />
            Reset Workspace
          </button>
        </section>

        <OperationsInbox alerts={operations.alerts} />

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {operations.metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </section>

        <nav className="tab-bar mt-6" aria-label="Command center views">
          {views.map((view) => (
            <button
              key={view.id}
              type="button"
              className={activeView === view.id ? 'tab-button tab-button-active' : 'tab-button'}
              onClick={() => setActiveView(view.id)}
            >
              {view.label}
            </button>
          ))}
        </nav>

        {renderView()}
      </div>

      {statusRequest ? (
        <ConfirmDialog
          title={`Move ${statusRequest.event.label} to ${statusRequest.status}?`}
          description="This updates the local campaign lifecycle and records a restorable audit entry."
          confirmLabel={`Move to ${statusRequest.status}`}
          tone={statusRequest.status === 'RolledBack' ? 'danger' : 'primary'}
          onCancel={() => setStatusRequest(null)}
          onConfirm={() => {
            handleChangeStatus(statusRequest.event, statusRequest.status);
            setStatusRequest(null);
          }}
        >
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-tertiary">Current status</dt>
              <dd className="text-primary mt-1 font-semibold">{statusRequest.event.status}</dd>
            </div>
            <div>
              <dt className="text-tertiary">Next status</dt>
              <dd className="text-primary mt-1 font-semibold">{statusRequest.status}</dd>
            </div>
            <div>
              <dt className="text-tertiary">Rollout</dt>
              <dd className="text-primary mt-1 font-semibold">{statusRequest.event.rollout}%</dd>
            </div>
            <div>
              <dt className="text-tertiary">Rollback target</dt>
              <dd className="text-primary mt-1 font-semibold">{statusRequest.event.rollbackTarget || 'Missing'}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-tertiary">Config diff</dt>
              <dd className="text-primary mt-1 font-semibold">
                {statusRequest.event.configChanges.map((change) => `${change.key}: ${change.before} to ${change.after}`).join(', ')}
              </dd>
            </div>
          </dl>
        </ConfirmDialog>
      ) : null}

      {resetRequested ? (
        <ConfirmDialog
          title="Reset workspace?"
          description="This restores the seeded command center state, clears local campaign changes, resets the forecast view, and replaces local audit entries."
          confirmLabel="Reset Workspace"
          tone="danger"
          onCancel={() => setResetRequested(false)}
          onConfirm={handleResetWorkspace}
        />
      ) : null}
    </main>
  );
}
