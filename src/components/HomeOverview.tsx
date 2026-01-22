import React from 'react';
import { Room, Device } from '../types';

interface HomeOverviewProps {
  rooms: Room[];
  devices: Device[];
}

const HomeOverview: React.FC<HomeOverviewProps> = ({ rooms, devices }) => {
  const getActiveDeviceCount = (roomId: string): number => {
    return devices.filter(device => device.roomId === roomId && device.status === 'On').length;
  };

  return (
    <div className="section">
      <h2>Home Overview</h2>
      <div className="room-list">
        {rooms.map(room => (
          <div key={room.id} className="room-card">
            <h3>{room.name}</h3>
            <p className="device-count">
              Active Devices: <span className="count">{getActiveDeviceCount(room.id)}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeOverview;
