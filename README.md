# Smart Home Control Dashboard

A lightweight, in-memory dashboard that mirrors the provided UI spec for home overview, room control, and device settings. Built with Vite + React and zero backend.

## Requirements
- Node.js 18+
- npm (ships with Node)

## Setup
1. Install dependencies
   ```bash
   npm install
   ```
2. Start the dev server
   ```bash
   npm run dev
   ```
3. Open the printed local URL (default http://localhost:5173).

## Features mapped to the spec
- Home Overview: lists all rooms with active/total device counts and progress visualization.
- Room Control: room tabs + device cards that support on/off toggles and value sliders; selecting a device focuses its settings.
- Device Settings: shows details for the selected device, supports renaming, and resetting to the original default state.
- State coherence: every change instantly updates all sections; active counts derive from current device status only.
- Constraints honored: mock data only, no persistence, no auth, no backend calls.

## Project structure
- `src/App.jsx` — main layout and interaction logic
- `src/data.js` — initial in-memory rooms/devices and defaults for resets
- `src/styles.css` — theme, layout, and component styling
- `vite.config.js` — Vite config with React plugin

## Notes
- Device slider ranges are type-aware: lights/cameras 0–100, thermostats 10–30 (°C).
- Reset returns name, status, and value to the seeded defaults defined in `src/data.js`.
