# Smart Home Control Dashboard

A modern, interactive dashboard for controlling smart home devices across multiple rooms.

## Features

- **Home Overview**: View all rooms and active device counts at a glance
- **Room Control**: Select rooms, toggle devices, and adjust device settings (brightness/temperature)
- **Device Settings**: View device details, rename devices, and reset to defaults

## Tech Stack

- React 18
- TypeScript
- Vite
- CSS3

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to:
```
http://localhost:5173
```

## Build for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── HomeOverview.tsx    # Room overview with device counts
│   │   ├── RoomControl.tsx     # Room device control interface
│   │   └── DeviceSettings.tsx  # Device management interface
│   ├── types.ts                 # TypeScript type definitions
│   ├── mockData.ts              # Initial mock data
│   ├── App.tsx                  # Main application component
│   ├── App.css                  # Application styles
│   └── main.tsx                 # Application entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Usage

### Home Overview
- Displays all rooms in your smart home
- Shows the count of active (On) devices per room
- Updates automatically when device states change

### Room Control
- Select a room from the dropdown
- View all devices in the selected room
- Toggle devices On/Off using the status button
- Adjust brightness (Lights) or temperature (Thermostats) using the slider
- Sliders are disabled when devices are Off

### Device Settings
- Select any device from the dropdown
- View complete device details (type, status, value)
- Rename devices by clicking the "Rename" button
- Reset devices to default state (Off, brightness: 50%, temperature: 20°C)

## State Management

- All state is managed in-memory using React hooks
- Changes reflect immediately across all sections
- No backend or persistence - data resets on page refresh

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for desktop and mobile devices
