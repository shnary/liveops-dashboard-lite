export type LiveEventKey = 'springCoins' | 'founderChest' | 'xpCatchup';

export interface Metric {
  label: string;
  value: string;
  delta: string;
  tone: 'cyan' | 'green' | 'amber' | 'rose';
  context: string;
}

export interface RevenuePoint {
  day: string;
  revenue: number;
  payers: number;
  arpdau: number;
}

export interface LiveEvent {
  key: LiveEventKey;
  label: string;
  description: string;
  status: 'enabled' | 'disabled';
  audience: string;
  startsAt: string;
  endsAt: string;
  rollout: number;
  projectedLift: number;
  owner: string;
  configKeys: string[];
}

export interface Player {
  id: string;
  displayName: string;
  level: number;
  coins: number;
  gems: number;
  lastLogin: string;
  country: string;
  segment: string;
  lifetimeSpend: number;
  accountState: 'healthy' | 'watch' | 'blocked';
  riskFlags: string[];
  openTickets: number;
}

export interface PlayerSegment {
  name: string;
  players: number;
  d1Retention: string;
  arpdau: string;
  liveOffer: string;
  priority: 'Growth' | 'Monetization' | 'Support';
}

export interface AuditEntry {
  id: string;
  time: string;
  actor: string;
  action: string;
  detail: string;
  severity: 'info' | 'success' | 'warning';
}

export interface OperationsState {
  metrics: Metric[];
  revenue: RevenuePoint[];
  events: LiveEvent[];
  players: Player[];
  segments: PlayerSegment[];
  auditLog: AuditEntry[];
}
