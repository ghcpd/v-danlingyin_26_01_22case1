import React, { useState } from 'react';
import { Room, Device } from '../types';

interface RoomControlProps {
  rooms: Room[];
  devices: Device[];
  onToggleDevice: (deviceId: string) => void;
  onUpdateDeviceValue: (deviceId: string, value: number) => void;
}

const RoomControl: React.FC<RoomControlProps> = ({ 
  rooms, 
  devices, 
  onToggleDevice, 
  onUpdateDeviceValue 
}) => {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(rooms[0]?.id || '');

  const roomDevices = devices.filter(device => device.roomId === selectedRoomId);

  const getDeviceLabel = (device: Device): string => {
    if (device.type === 'Light') {
      return `Brightness: ${device.value}%`;
    } else if (device.type === 'Thermostat') {
      return `Temperature: ${device.value}°C`;
    }
    return '';
  };

  return (
    <div className="section">
      <h2>Room Control</h2>
      <div className="room-selector">
        <label htmlFor="room-select">Select Room:</label>
        <select 
          id="room-select"
          value={selectedRoomId} 
          onChange={(e) => setSelectedRoomId(e.target.value)}
        >
          {rooms.map(room => (
            <option key={room.id} value={room.id}>{room.name}</option>
          ))}
        </select>
      </div>

      <div className="device-list">
        {roomDevices.length === 0 ? (
          <p>No devices in this room</p>
        ) : (
          roomDevices.map(device => (
            <div key={device.id} className="device-item">
              <div className="device-header">
                <h4>{device.name}</h4>
                <span className="device-type">{device.type}</span>
                <button 
                  className={`toggle-btn ${device.status === 'On' ? 'on' : 'off'}`}
                  onClick={() => onToggleDevice(device.id)}
                >
                  {device.status}
                </button>
              </div>
              {device.type !== 'Camera' && (
                <div className="device-control">
                  <label>{getDeviceLabel(device)}</label>
                  <input 
                    type="range"
                    min={device.type === 'Light' ? 0 : 16}
                    max={device.type === 'Light' ? 100 : 30}
                    value={device.value}
                    onChange={(e) => onUpdateDeviceValue(device.id, Number(e.target.value))}
                    disabled={device.status === 'Off'}
                  />
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RoomControl;
