# Design

## 1. Brand Identity

LiveOps Dashboard Lite uses a product-first visual language for game studio operations. It should feel calm, legible, and credible under both focused daytime review and dim-room campaign monitoring.

## 2. Color System

Use OKLCH tokens for all major surfaces.

Strategy: restrained product palette.

Accent role: cyan-blue for primary actions, selected states, and revenue data.

Success role: green for enabled events and positive outcomes.

Warning role: amber for attention states.

Risk role: rose for negative deltas or missing results.

Neutrals are tinted toward blue-green in dark mode and warm slate in light mode. Avoid pure black, pure white, and high-saturation background fills.

## 3. Typography

Use a system UI sans stack for product familiarity. Keep headings compact, data values clear, and labels restrained. Body copy should remain under 75 characters per line where possible.

## 4. Components

Core components include metric tiles, chart panels, event rows, toggle switches, action buttons, player lookup fields, status badges, and theme controls. Components use consistent 8px radius, visible borders, clear hover states, and explicit focus rings.

## 5. Layout

Desktop uses a two-column operations layout: charts and active state on the left, controls and lookup on the right. Mobile stacks the same modules in task order. Spacing should vary by hierarchy while staying on a 4px grid.

## 6. Motion

Use short 160-240ms transitions for hover, theme changes, toggles, loading, and chart updates. Motion must communicate state, not decorate. Respect `prefers-reduced-motion`.
