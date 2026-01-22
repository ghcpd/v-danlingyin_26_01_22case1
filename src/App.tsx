import { useState } from 'react';
import HomeOverview from './components/HomeOverview';
import RoomControl from './components/RoomControl';
import DeviceSettings from './components/DeviceSettings';
import { Room, Device } from './types';
import { initialRooms, initialDevices } from './mockData';
import './App.css';

function App() {
  const [rooms] = useState<Room[]>(initialRooms);
  const [devices, setDevices] = useState<Device[]>(initialDevices);

  const handleToggleDevice = (deviceId: string) => {
    setDevices(prevDevices =>
      prevDevices.map(device =>
        device.id === deviceId
          ? { ...device, status: device.status === 'On' ? 'Off' : 'On' }
          : device
      )
    );
  };

  const handleUpdateDeviceValue = (deviceId: string, value: number) => {
    setDevices(prevDevices =>
      prevDevices.map(device =>
        device.id === deviceId
          ? { ...device, value }
          : device
      )
    );
  };

  const handleRenameDevice = (deviceId: string, newName: string) => {
    setDevices(prevDevices =>
      prevDevices.map(device =>
        device.id === deviceId
          ? { ...device, name: newName }
          : device
      )
    );
  };

  const handleResetDevice = (deviceId: string) => {
    setDevices(prevDevices =>
      prevDevices.map(device => {
        if (device.id === deviceId) {
          const defaultValue = device.type === 'Light' ? 50 : 20;
          return { ...device, status: 'Off', value: defaultValue };
        }
        return device;
      })
    );
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏠 Smart Home Control Dashboard</h1>
      </header>
      <main className="app-main">
        <HomeOverview rooms={rooms} devices={devices} />
        <RoomControl 
          rooms={rooms} 
          devices={devices}
          onToggleDevice={handleToggleDevice}
          onUpdateDeviceValue={handleUpdateDeviceValue}
        />
        <DeviceSettings 
          devices={devices}
          onRenameDevice={handleRenameDevice}
          onResetDevice={handleResetDevice}
        />
      </main>
    </div>
  );
}

export default App;
