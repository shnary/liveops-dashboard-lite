# LiveOps Dashboard Lite

A lightweight live operations dashboard for indie game developers and small studio operators.

## Features

- Dashboard cards for DAU, revenue, ARPDAU, and retention.
- Seven-day revenue chart with payer count and ARPDAU context.
- Event control panel with schedules, rollout percentage, owners, and config keys.
- Active events list that updates immediately from control toggles.
- Player lookup with segment, balance, spend, account health, and support flags.
- Event impact forecast based on active event lift estimates and rollout percentage.
- Audience targeting table for LiveOps segments.
- Local audit trail for event and support desk actions.
- Local-first persisted workspace state with a reset control.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React

## Screenshots

![LiveOps Dashboard Lite desktop light mode screenshot](public/screenshots/dashboard-desktop-light.png)

## Data and Integration Model

The app is local-first today. It ships with seeded operations data and stores
workspace changes in browser local storage.

The data layer is isolated behind an operations data source boundary, so a
future database-backed version can swap local storage for a hosted API,
Supabase, Firebase, or another backend-as-a-service without rewriting the
dashboard components.

No backend is included in this project. If a database connection is added later,
keep these rules:

- Treat every Vite client environment variable as public. Do not put database
  passwords, service-role keys, admin tokens, or signing secrets in `VITE_*`
  values.
- For Supabase, expose only safe browser keys and protect tables with explicit
  grants plus Row Level Security policies.
- For Firebase, enforce reads and writes with Firebase Security Rules.
- Put privileged operations behind a serverless function or API layer.
- Authorize every record-level action server-side. Do not trust a player ID,
  event key, or segment ID just because it came from the client.

## How To Run Locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

Workspace changes are stored in browser local storage. Use **Reset Workspace** in the app to restore the seeded operations state.

## Production Build

```bash
npm run build
```

The compiled app will be created in `dist/`.
