export type LiveEventKey = 'springCoins' | 'founderChest' | 'xpCatchup' | 'mayCampaign';

export type CampaignStatus = 'Draft' | 'Simulated' | 'Approved' | 'Scheduled' | 'Live' | 'Paused' | 'Ended' | 'RolledBack';
export type CampaignPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type Platform = 'iOS' | 'Android' | 'Web' | 'All';
export type AlertSeverity = 'info' | 'warning' | 'critical';
export type ConsentState = 'analytics' | 'ads' | 'limited' | 'unknown';
export type Environment = 'local' | 'staging' | 'production-export';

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

export interface ConfigChange {
  key: string;
  before: string;
  after: string;
  type: 'bool' | 'number' | 'string' | 'json';
}

export interface GuardrailMetric {
  metric: string;
  current: string;
  threshold: string;
  status: 'healthy' | 'watch' | 'breached';
}

export interface ApprovalState {
  requester: string;
  approver: string;
  reason: string;
  approvedAt: string;
}

export interface LiveEvent {
  key: LiveEventKey;
  label: string;
  description: string;
  status: CampaignStatus;
  audience: string;
  audienceSize: number;
  startsAt: string;
  endsAt: string;
  timezone: string;
  rollout: number;
  projectedLift: number;
  projectedRange: {
    best: number;
    expected: number;
    worst: number;
  };
  confidence: 'Low' | 'Medium' | 'High';
  owner: string;
  priority: CampaignPriority;
  platforms: Platform[];
  regions: string[];
  dependencies: LiveEventKey[];
  configKeys: string[];
  configChanges: ConfigChange[];
  guardrails: GuardrailMetric[];
  rollbackTarget: string;
  killSwitchKey: string;
  readinessIssues: string[];
  approval: ApprovalState;
  linkedOfferKeys: string[];
  experimentKey?: string;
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
  supportNotes: string[];
  purchaseHistory: PurchaseRecord[];
  currencyLedger: CurrencyLedgerEntry[];
  eventExposure: EventExposure[];
}

export interface PurchaseRecord {
  id: string;
  time: string;
  sku: string;
  gross: number;
  net: number;
  status: 'settled' | 'refunded' | 'pending';
}

export interface CurrencyLedgerEntry {
  id: string;
  time: string;
  currency: 'coins' | 'gems';
  direction: 'grant' | 'earn' | 'spend' | 'revoke';
  amount: number;
  source: string;
  balanceAfter: number;
}

export interface EventExposure {
  eventKey: LiveEventKey;
  firstSeenAt: string;
  variant: string;
  purchases: number;
}

export interface PlayerSegment {
  name: string;
  players: number;
  d1Retention: string;
  d7Retention: string;
  d30Retention: string;
  arpdau: string;
  payerConversion: string;
  liveOffer: string;
  priority: 'Growth' | 'Monetization' | 'Support';
  churnRisk: 'Low' | 'Medium' | 'High';
}

export interface AuditEntry {
  id: string;
  time: string;
  actor: string;
  action: string;
  detail: string;
  severity: 'info' | 'success' | 'warning';
  entityType: 'campaign' | 'player' | 'offer' | 'experiment' | 'workspace' | 'data';
  entityId: string;
  reason: string;
  approval: string;
  before?: string;
  after?: string;
}

export interface RawEventFact {
  event_id: string;
  event_name: string;
  schema_version: number;
  event_ts_utc: string;
  received_ts_utc: string;
  player_id_hash: string;
  install_id: string;
  session_id: string;
  platform: Platform;
  app_version: string;
  country: string;
  consent_state: ConsentState;
  environment: Environment;
  family: 'lifecycle' | 'progression' | 'economy' | 'monetization' | 'ads' | 'liveops' | 'support' | 'admin';
}

export interface DailyKpiSnapshot {
  date: string;
  dau: number;
  newUsers: number;
  returningUsers: number;
  revenue: number;
  refunds: number;
  payers: number;
  arpdau: number;
  arppu: number;
  payerConversion: number;
  d1: number;
  d7: number;
  d30: number;
  crashFreeUsers: number;
  dataFreshnessMinutes: number;
}

export interface CohortRetention {
  installDate: string;
  segment: string;
  country: string;
  platform: Platform;
  d1: number;
  d3: number;
  d7: number;
  d14: number;
  d30: number;
}

export interface EconomyLedgerAggregate {
  currency: 'coins' | 'gems';
  source: string;
  sink: string;
  earned: number;
  spent: number;
  netChange: number;
  medianBalance: number;
  p90Balance: number;
}

export interface MonetizationAggregate {
  sku: string;
  label: string;
  revenue: number;
  purchases: number;
  refunds: number;
  payers: number;
  conversion: number;
  netRevenue: number;
}

export interface FunnelStepAggregate {
  funnelId: string;
  step: string;
  users: number;
  conversion: number;
  dropoff: number;
}

export interface ExperimentSnapshot {
  id: string;
  name: string;
  status: 'Draft' | 'Running' | 'Decision needed' | 'Stopped' | 'Won' | 'Lost';
  assignmentEvent: string;
  exposureEvent: string;
  primaryMetric: string;
  guardrailMetrics: string[];
  variants: ExperimentVariant[];
  srmStatus: 'Clear' | 'Watch' | 'Failed';
  sampleSize: number;
  decision: string;
}

export interface ExperimentVariant {
  name: string;
  allocation: number;
  exposures: number;
  conversion: number;
  revenuePerUser: number;
  retentionGuardrail: number;
}

export interface DataQualityStatus {
  source: string;
  freshnessMinutes: number;
  volume: number;
  schemaErrors: number;
  duplicateRate: number;
  lateEventRate: number;
  status: 'healthy' | 'watch' | 'blocked';
}

export interface LiveOpsAlert {
  id: string;
  title: string;
  detail: string;
  severity: AlertSeverity;
  owner: string;
  linkedEntity: string;
  metric: string;
  condition: string;
  lastTriggered: string;
  status: 'open' | 'investigating' | 'muted' | 'resolved';
}

export interface Offer {
  key: string;
  label: string;
  segment: string;
  sku: string;
  price: string;
  startsAt: string;
  endsAt: string;
  eligibility: string;
  rewards: string[];
  economyImpact: string;
  refundRisk: 'Low' | 'Medium' | 'High';
  complianceFlags: string[];
}

export interface OperationsState {
  metrics: Metric[];
  revenue: RevenuePoint[];
  events: LiveEvent[];
  players: Player[];
  segments: PlayerSegment[];
  auditLog: AuditEntry[];
  rawEvents: RawEventFact[];
  kpiSnapshots: DailyKpiSnapshot[];
  cohorts: CohortRetention[];
  economy: EconomyLedgerAggregate[];
  monetization: MonetizationAggregate[];
  funnels: FunnelStepAggregate[];
  experiments: ExperimentSnapshot[];
  dataQuality: DataQualityStatus[];
  alerts: LiveOpsAlert[];
  offers: Offer[];
}
