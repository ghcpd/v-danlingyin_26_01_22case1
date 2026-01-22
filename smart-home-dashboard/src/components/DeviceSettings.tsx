import React, { useState, useEffect } from 'react';
import { useHome } from '../context/HomeContext';

const DeviceSettings: React.FC = () => {
  const { selectedDeviceId, getDeviceById, rooms, renameDevice, resetDevice } = useHome();

  const device = selectedDeviceId ? getDeviceById(selectedDeviceId) : undefined;
  const room = device ? rooms.find((r) => r.id === device.roomId) : undefined;

  const [newName, setNewName] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (device) {
      setNewName(device.name);
      setIsEditing(false);
    }
  }, [device]);

  const handleRename = () => {
    if (device && newName.trim()) {
      renameDevice(device.id, newName.trim());
      setIsEditing(false);
    }
  };

  const handleReset = () => {
    if (device) {
      resetDevice(device.id);
    }
  };

  const handleCancelEdit = () => {
    if (device) {
      setNewName(device.name);
      setIsEditing(false);
    }
  };

  if (!device) {
    return (
      <div className="section device-settings">
        <h2>⚙️ Device Settings</h2>
        <div className="no-device-selected">
          <p>Select a device from Room Control to view and edit its settings.</p>
        </div>
      </div>
    );
  }

  const getTypeIcon = () => {
    switch (device.type) {
      case 'Light':
        return '💡';
      case 'Thermostat':
        return '🌡️';
      case 'Camera':
        return '📷';
      default:
        return '📱';
    }
  };

  const getValueDescription = () => {
    switch (device.type) {
      case 'Light':
        return `Brightness: ${device.value}%`;
      case 'Thermostat':
        return `Temperature: ${device.value}°F`;
      case 'Camera':
        return 'Recording status only';
      default:
        return `Value: ${device.value}`;
    }
  };

  return (
    <div className="section device-settings">
      <h2>⚙️ Device Settings</h2>

      <div className="device-details">
        <div className="detail-header">
          <span className="detail-icon">{getTypeIcon()}</span>
          <div className="detail-info">
            {isEditing ? (
              <div className="rename-form">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Enter device name"
                  autoFocus
                />
                <div className="rename-actions">
                  <button className="save-btn" onClick={handleRename}>
                    Save
                  </button>
                  <button className="cancel-btn" onClick={handleCancelEdit}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3 className="device-title">{device.name}</h3>
                <button className="edit-btn" onClick={() => setIsEditing(true)}>
                  ✏️ Rename
                </button>
              </>
            )}
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-label">ID:</span>
            <span className="detail-value">{device.id}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Type:</span>
            <span className="detail-value">{device.type}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Status:</span>
            <span className={`detail-value status-${device.status.toLowerCase()}`}>
              {device.status === 'On' ? '🟢 On' : '🔴 Off'}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Value:</span>
            <span className="detail-value">{getValueDescription()}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Room:</span>
            <span className="detail-value">{room?.name || 'Unknown'}</span>
          </div>
        </div>

        <div className="settings-actions">
          <button className="reset-btn" onClick={handleReset}>
            🔄 Reset to Default
          </button>
          <p className="reset-hint">
            Resets device to Off status and default value ({device.type === 'Light' ? '50%' : device.type === 'Thermostat' ? '70°F' : 'N/A'})
          </p>
        </div>
      </div>
    </div>
  );
};

export default DeviceSettings;
