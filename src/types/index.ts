export type LiveEventKey = 'doubleCoins' | 'specialChestDrop' | 'xpBoost';

export interface Metric {
  label: string;
  value: string;
  delta: string;
  tone: 'cyan' | 'green' | 'amber' | 'rose';
}

export interface RevenuePoint {
  day: string;
  revenue: number;
}

export interface LiveEvent {
  key: LiveEventKey;
  label: string;
  description: string;
  status: 'enabled' | 'disabled';
  audience: string;
}

export interface Player {
  id: string;
  level: number;
  coins: number;
  lastLogin: string;
  country: string;
}
