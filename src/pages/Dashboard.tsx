import { useEffect, useMemo, useState } from 'react';
import { Gauge } from 'lucide-react';
import { ActiveEventsList } from '../components/ActiveEventsList';
import { EventControlPanel } from '../components/EventControlPanel';
import { ImpactSimulation } from '../components/ImpactSimulation';
import { MetricCard } from '../components/MetricCard';
import { PlayerLookup } from '../components/PlayerLookup';
import { RevenueChart } from '../components/RevenueChart';
import { ThemeToggle } from '../components/ThemeToggle';
import {
  baseRevenueData,
  dashboardMetrics,
  liveEvents as initialLiveEvents,
  players,
  simulatedRevenueData,
} from '../data/mockData';
import type { LiveEvent } from '../types';

type Theme = 'dark' | 'light';

function getInitialTheme(): Theme {
  const storedTheme = window.localStorage.getItem('liveops-theme');

  if (storedTheme === 'dark' || storedTheme === 'light') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function Dashboard() {
  const [events, setEvents] = useState<LiveEvent[]>(initialLiveEvents);
  const [simulated, setSimulated] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const revenueData = useMemo(() => (simulated ? simulatedRevenueData : baseRevenueData), [simulated]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem('liveops-theme', theme);
  }, [theme]);

  const handleToggleEvent = (key: LiveEvent['key']) => {
    setEvents((currentEvents) =>
      currentEvents.map((event) =>
        event.key === key
          ? { ...event, status: event.status === 'enabled' ? 'disabled' : 'enabled' }
          : event,
      ),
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
            <h1 className="text-primary mt-4 text-3xl font-semibold tracking-normal sm:text-4xl">LiveOps Dashboard Lite</h1>
            <p className="text-secondary mt-3 max-w-2xl text-base leading-7">
              Monitor revenue, manage events, and inspect mock player records from one operations view.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="panel-raised min-w-44">
              <p className="eyebrow">Environment</p>
              <p className="mt-1 font-semibold" style={{ color: 'var(--success)' }}>
                Mock production
              </p>
            </div>
            <ThemeToggle theme={theme} onToggle={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))} />
          </div>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardMetrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(360px,0.75fr)]">
          <div className="space-y-6">
            <RevenueChart data={revenueData} simulated={simulated} />
            <div className="grid gap-6 lg:grid-cols-2">
              <ActiveEventsList events={events} />
              <ImpactSimulation
                simulated={simulated}
                onSimulate={() => setSimulated(true)}
                onReset={() => setSimulated(false)}
              />
            </div>
          </div>

          <div className="space-y-6">
            <EventControlPanel events={events} onToggle={handleToggleEvent} />
            <PlayerLookup players={players} />
          </div>
        </section>
      </div>
    </main>
  );
}
