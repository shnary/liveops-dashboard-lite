# LiveOps Dashboard Lite

A lightweight live operations dashboard prototype for indie game developers.

## Features

- Dashboard cards for DAU, revenue, ARPDAU, and retention.
- Seven-day revenue chart powered by fixed mock data.
- Event control panel for Double Coins, Special Chest Drop, and XP Boost.
- Active events list that updates immediately from control toggles.
- Player lookup with predefined player records and a fake loading state.
- Event impact simulation that spikes the revenue chart with a smooth UI transition.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React

## Screenshots

![LiveOps Dashboard Lite desktop dark mode screenshot](public/screenshots/dashboard-desktop-dark.png)

![LiveOps Dashboard Lite desktop light mode screenshot](public/screenshots/dashboard-desktop-light.png)

![LiveOps Dashboard Lite mobile dark mode screenshot](public/screenshots/dashboard-mobile-dark.png)

![LiveOps Dashboard Lite mobile light mode screenshot](public/screenshots/dashboard-mobile-light.png)

## How To Run Locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Production Build

```bash
npm run build
```

The compiled app will be created in `dist/`.
