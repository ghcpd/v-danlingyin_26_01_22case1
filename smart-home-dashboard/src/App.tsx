import React from 'react';
import { HomeProvider } from './context/HomeContext';
import HomeOverview from './components/HomeOverview';
import RoomControl from './components/RoomControl';
import DeviceSettings from './components/DeviceSettings';
import './App.css';

const App: React.FC = () => {
  return (
    <HomeProvider>
      <div className="app">
        <header className="app-header">
          <h1>🏡 Smart Home Control Dashboard</h1>
        </header>
        <main className="app-main">
          <HomeOverview />
          <RoomControl />
          <DeviceSettings />
        </main>
        <footer className="app-footer">
          <p>Smart Home Dashboard © 2026 - In-Memory State Only</p>
        </footer>
      </div>
    </HomeProvider>
  );
};

export default App;
