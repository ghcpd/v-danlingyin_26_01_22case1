import React from 'react';
import { useHome } from '../context/HomeContext';
import { Device } from '../types';

const DeviceIcon: React.FC<{ type: Device['type'] }> = ({ type }) => {
  switch (type) {
    case 'Light':
      return <span className="device-icon">💡</span>;
    case 'Thermostat':
      return <span className="device-icon">🌡️</span>;
    case 'Camera':
      return <span className="device-icon">📷</span>;
    default:
      return <span className="device-icon">📱</span>;
  }
};

const getValueLabel = (device: Device): string => {
  switch (device.type) {
    case 'Light':
      return `Brightness: ${device.value}%`;
    case 'Thermostat':
      return `Temperature: ${device.value}°F`;
    case 'Camera':
      return 'No adjustable value';
    default:
      return '';
  }
};

const getSliderConfig = (device: Device): { min: number; max: number; step: number } => {
  switch (device.type) {
    case 'Light':
      return { min: 0, max: 100, step: 1 };
    case 'Thermostat':
      return { min: 50, max: 90, step: 1 };
    default:
      return { min: 0, max: 100, step: 1 };
  }
};

const RoomControl: React.FC = () => {
  const {
    rooms,
    selectedRoomId,
    selectedDeviceId,
    getDevicesByRoom,
    selectRoom,
    selectDevice,
    toggleDevice,
    adjustDeviceValue,
  } = useHome();

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId);
  const devices = selectedRoomId ? getDevicesByRoom(selectedRoomId) : [];

  return (
    <div className="section room-control">
      <h2>🎛️ Room Control</h2>

      <div className="room-selector">
        <label htmlFor="room-select">Select Room:</label>
        <select
          id="room-select"
          value={selectedRoomId || ''}
          onChange={(e) => selectRoom(e.target.value || null)}
        >
          <option value="">-- Select a room --</option>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name}
            </option>
          ))}
        </select>
      </div>

      {selectedRoom ? (
        <div className="devices-container">
          <h3>Devices in {selectedRoom.name}</h3>
          {devices.length === 0 ? (
            <p className="no-devices">No devices in this room.</p>
          ) : (
            <div className="device-list">
              {devices.map((device) => {
                const isSelected = selectedDeviceId === device.id;
                const sliderConfig = getSliderConfig(device);

                return (
                  <div
                    key={device.id}
                    className={`device-card ${isSelected ? 'selected' : ''} ${device.status === 'On' ? 'device-on' : 'device-off'}`}
                    onClick={() => selectDevice(device.id)}
                  >
                    <div className="device-header">
                      <DeviceIcon type={device.type} />
                      <span className="device-name">{device.name}</span>
                      <span className="device-type">({device.type})</span>
                    </div>

                    <div className="device-controls">
                      <button
                        className={`toggle-btn ${device.status === 'On' ? 'on' : 'off'}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleDevice(device.id);
                        }}
                      >
                        {device.status === 'On' ? 'Turn Off' : 'Turn On'}
                      </button>

                      {device.type !== 'Camera' && (
                        <div className="slider-container">
                          <label>{getValueLabel(device)}</label>
                          <input
                            type="range"
                            min={sliderConfig.min}
                            max={sliderConfig.max}
                            step={sliderConfig.step}
                            value={device.value}
                            onChange={(e) => {
                              e.stopPropagation();
                              adjustDeviceValue(device.id, Number(e.target.value));
                            }}
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="no-room-selected">
          <p>Please select a room to view and control devices.</p>
        </div>
      )}
    </div>
  );
};

export default RoomControl;
