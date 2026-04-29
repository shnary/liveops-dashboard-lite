import { operationsSeed } from './operationsSeed';
import type { AuditEntry, OperationsState } from '../types';

const STORAGE_KEY = 'liveops-dashboard-lite:operations-state';

export interface OperationsDataSource {
  load: () => OperationsState;
  save: (state: OperationsState) => void;
  reset: () => OperationsState;
}

function cloneState(state: OperationsState): OperationsState {
  return JSON.parse(JSON.stringify(state)) as OperationsState;
}

function isOperationsState(value: unknown): value is OperationsState {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Partial<OperationsState>;
  return Array.isArray(candidate.metrics)
    && Array.isArray(candidate.revenue)
    && Array.isArray(candidate.events)
    && Array.isArray(candidate.players)
    && Array.isArray(candidate.segments)
    && Array.isArray(candidate.auditLog)
    && Array.isArray(candidate.rawEvents)
    && Array.isArray(candidate.kpiSnapshots)
    && Array.isArray(candidate.cohorts)
    && Array.isArray(candidate.economy)
    && Array.isArray(candidate.monetization)
    && Array.isArray(candidate.funnels)
    && Array.isArray(candidate.experiments)
    && Array.isArray(candidate.dataQuality)
    && Array.isArray(candidate.alerts)
    && Array.isArray(candidate.offers);
}

export const localOperationsDataSource: OperationsDataSource = {
  load() {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return cloneState(operationsSeed);
    }

    try {
      const parsed = JSON.parse(stored) as unknown;
      return isOperationsState(parsed) ? parsed : cloneState(operationsSeed);
    } catch {
      return cloneState(operationsSeed);
    }
  },
  save(state) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  },
  reset() {
    window.localStorage.removeItem(STORAGE_KEY);
    return cloneState(operationsSeed);
  },
};

export const operationsDataSource: OperationsDataSource = localOperationsDataSource;

export function loadOperationsState(): OperationsState {
  return operationsDataSource.load();
}

export function saveOperationsState(state: OperationsState) {
  operationsDataSource.save(state);
}

export function resetOperationsState(): OperationsState {
  return operationsDataSource.reset();
}

export function createAuditEntry(
  action: string,
  detail: string,
  severity: AuditEntry['severity'] = 'info',
  entityType: AuditEntry['entityType'] = 'workspace',
  entityId = 'local-workspace',
  reason = 'Local operator action.',
  before?: string,
  after?: string,
): AuditEntry {
  const now = new Date();

  return {
    id: `audit-${now.getTime()}`,
    time: now.toLocaleString(undefined, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }),
    actor: 'local.operator',
    action,
    detail,
    severity,
    entityType,
    entityId,
    reason,
    approval: 'local.operator',
    before,
    after,
  };
}
