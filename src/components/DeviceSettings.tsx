import React, { useState } from 'react';
import { Device } from '../types';

interface DeviceSettingsProps {
  devices: Device[];
  onRenameDevice: (deviceId: string, newName: string) => void;
  onResetDevice: (deviceId: string) => void;
}

const DeviceSettings: React.FC<DeviceSettingsProps> = ({ 
  devices, 
  onRenameDevice, 
  onResetDevice 
}) => {
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>(devices[0]?.id || '');
  const [editName, setEditName] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const selectedDevice = devices.find(d => d.id === selectedDeviceId);

  const handleStartEdit = () => {
    if (selectedDevice) {
      setEditName(selectedDevice.name);
      setIsEditing(true);
    }
  };

  const handleSaveEdit = () => {
    if (editName.trim() && selectedDevice) {
      onRenameDevice(selectedDevice.id, editName.trim());
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditName('');
  };

  const handleReset = () => {
    if (selectedDevice && window.confirm(`Reset ${selectedDevice.name} to default state?`)) {
      onResetDevice(selectedDevice.id);
    }
  };

  return (
    <div className="section">
      <h2>Device Settings</h2>
      <div className="device-selector">
        <label htmlFor="device-select">Select Device:</label>
        <select 
          id="device-select"
          value={selectedDeviceId} 
          onChange={(e) => {
            setSelectedDeviceId(e.target.value);
            setIsEditing(false);
          }}
        >
          {devices.map(device => (
            <option key={device.id} value={device.id}>{device.name}</option>
          ))}
        </select>
      </div>

      {selectedDevice && (
        <div className="device-details">
          <h3>Device Details</h3>
          <div className="detail-row">
            <span className="label">Name:</span>
            {isEditing ? (
              <div className="edit-name">
                <input 
                  type="text" 
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  autoFocus
                />
                <button onClick={handleSaveEdit} className="save-btn">Save</button>
                <button onClick={handleCancelEdit} className="cancel-btn">Cancel</button>
              </div>
            ) : (
              <div>
                <span className="value">{selectedDevice.name}</span>
                <button onClick={handleStartEdit} className="edit-btn">Rename</button>
              </div>
            )}
          </div>
          <div className="detail-row">
            <span className="label">Type:</span>
            <span className="value">{selectedDevice.type}</span>
          </div>
          <div className="detail-row">
            <span className="label">Status:</span>
            <span className={`value status-${selectedDevice.status.toLowerCase()}`}>
              {selectedDevice.status}
            </span>
          </div>
          {selectedDevice.type !== 'Camera' && (
            <div className="detail-row">
              <span className="label">
                {selectedDevice.type === 'Light' ? 'Brightness:' : 'Temperature:'}
              </span>
              <span className="value">
                {selectedDevice.type === 'Light' 
                  ? `${selectedDevice.value}%` 
                  : `${selectedDevice.value}°C`}
              </span>
            </div>
          )}
          <div className="detail-actions">
            <button onClick={handleReset} className="reset-btn">
              Reset to Default
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeviceSettings;
