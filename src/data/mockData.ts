import type { LiveEvent, Metric, Player, RevenuePoint } from '../types';

export const dashboardMetrics: Metric[] = [
  { label: 'Daily Active Users', value: '18,420', delta: '+8.2%', tone: 'cyan' },
  { label: 'Revenue Today', value: '$12,860', delta: '+14.7%', tone: 'green' },
  { label: 'ARPDAU', value: '$0.70', delta: '+5.1%', tone: 'amber' },
  { label: 'D1 Retention', value: '42.8%', delta: '-1.3%', tone: 'rose' },
];

export const baseRevenueData: RevenuePoint[] = [
  { day: 'Thu', revenue: 8400 },
  { day: 'Fri', revenue: 9200 },
  { day: 'Sat', revenue: 11750 },
  { day: 'Sun', revenue: 10800 },
  { day: 'Mon', revenue: 9650 },
  { day: 'Tue', revenue: 11240 },
  { day: 'Wed', revenue: 12860 },
];

export const simulatedRevenueData: RevenuePoint[] = [
  { day: 'Thu', revenue: 8400 },
  { day: 'Fri', revenue: 9200 },
  { day: 'Sat', revenue: 11750 },
  { day: 'Sun', revenue: 10800 },
  { day: 'Mon', revenue: 12350 },
  { day: 'Tue', revenue: 15680 },
  { day: 'Wed', revenue: 21400 },
];

export const liveEvents: LiveEvent[] = [
  {
    key: 'doubleCoins',
    label: 'Double Coins',
    description: 'Boost campaign coin rewards for all players.',
    status: 'enabled',
    audience: 'All players',
  },
  {
    key: 'specialChestDrop',
    label: 'Special Chest Drop',
    description: 'Adds a limited chest to post-battle reward drops.',
    status: 'disabled',
    audience: 'Level 6+',
  },
  {
    key: 'xpBoost',
    label: 'XP Boost',
    description: 'Increases account XP gains during live events.',
    status: 'enabled',
    audience: 'New and returning players',
  },
];

export const players: Player[] = [
  {
    id: 'CBW-1024',
    level: 28,
    coins: 184250,
    lastLogin: '2026-04-29 09:42',
    country: 'United States',
  },
  {
    id: 'CBW-2048',
    level: 17,
    coins: 52900,
    lastLogin: '2026-04-28 22:11',
    country: 'Germany',
  },
  {
    id: 'CBW-4096',
    level: 41,
    coins: 392010,
    lastLogin: '2026-04-29 13:06',
    country: 'Brazil',
  },
  {
    id: 'CBW-8192',
    level: 9,
    coins: 14100,
    lastLogin: '2026-04-27 18:55',
    country: 'Japan',
  },
];
