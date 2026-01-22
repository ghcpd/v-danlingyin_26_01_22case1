# Smart Home Control Dashboard

A React + TypeScript application for controlling smart home devices across multiple rooms.

## Features

### 1. Home Overview
- Lists all rooms in the smart home
- Displays count of active (On) devices per room
- Click on a room to select it for control

### 2. Room Control
- Select a room from dropdown or by clicking in Home Overview
- View all devices in the selected room
- Toggle device On/Off with a button
- Adjust device values using sliders:
  - **Lights**: Brightness (0-100%)
  - **Thermostats**: Temperature (50-90°F)
  - **Cameras**: No adjustable value

### 3. Device Settings
- View detailed device information (ID, type, status, value, room)
- Rename any device
- Reset device to default state (Off + default value)

## State Management

The application uses React Context API for centralized state management. All state changes reflect immediately across all three sections, ensuring consistent UI updates.

## Tech Stack

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool & Dev Server
- **CSS** - Custom styling with modern design

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Setup & Run Instructions

1. **Navigate to the project directory:**
   ```bash
   cd smart-home-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173` (or the URL shown in terminal)

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Project Structure

```
smart-home-dashboard/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── README.md
└── src/
    ├── main.tsx              # Application entry point
    ├── App.tsx               # Main app component
    ├── App.css               # Global styles
    ├── types/
    │   └── index.ts          # TypeScript interfaces
    ├── data/
    │   └── mockData.ts       # Mock rooms & devices data
    ├── context/
    │   └── HomeContext.tsx   # Global state management
    └── components/
        ├── HomeOverview.tsx  # Room listing section
        ├── RoomControl.tsx   # Device control section
        └── DeviceSettings.tsx # Device details section
```

## Mock Data

The application comes pre-loaded with:
- 4 rooms: Living Room, Bedroom, Kitchen, Bathroom
- 11 devices of various types (Lights, Thermostats, Cameras)

## Constraints

As per specification:
- No data persistence (in-memory only)
- No authentication
- No real-time backend
