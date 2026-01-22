import React, { useMemo, useState } from 'react';
import { initialRooms, deviceDefaults } from './data';

const typeRanges = {
  Light: { min: 0, max: 100, step: 5, unit: '%' },
  Thermostat: { min: 10, max: 30, step: 0.5, unit: '°C' },
  Camera: { min: 0, max: 100, step: 5, unit: '%' }
};

function App() {
  const [rooms, setRooms] = useState(initialRooms);
  const [selectedRoomId, setSelectedRoomId] = useState(initialRooms[0]?.id || null);
  const [selectedDeviceId, setSelectedDeviceId] = useState(initialRooms[0]?.devices[0]?.id || null);

  const activeByRoom = useMemo(
    () =>
      rooms.map((room) => ({
        id: room.id,
        name: room.name,
        active: room.devices.filter((d) => d.status === 'On').length,
        total: room.devices.length
      })),
    [rooms]
  );

  const findDevice = (deviceId) => {
    for (const room of rooms) {
      const device = room.devices.find((d) => d.id === deviceId);
      if (device) return { room, device };
    }
    return { room: null, device: null };
  };

  const { room: selectedRoom, device: selectedDevice } = useMemo(
    () => findDevice(selectedDeviceId),
    [selectedDeviceId, rooms]
  );

  const updateDevice = (roomId, deviceId, updater) => {
    setRooms((prev) =>
      prev.map((room) =>
        room.id === roomId
          ? {
              ...room,
              devices: room.devices.map((device) =>
                device.id === deviceId ? updater(device) : device
              )
            }
          : room
      )
    );
  };

  const handleSelectRoom = (roomId) => {
    setSelectedRoomId(roomId);
    const nextRoom = rooms.find((room) => room.id === roomId);
    const fallbackDevice = nextRoom?.devices[0]?.id || null;
    setSelectedDeviceId(fallbackDevice);
  };

  const handleSelectDevice = (roomId, deviceId) => {
    setSelectedRoomId(roomId);
    setSelectedDeviceId(deviceId);
  };

  const handleToggleDevice = (roomId, deviceId) => {
    updateDevice(roomId, deviceId, (device) => ({
      ...device,
      status: device.status === 'On' ? 'Off' : 'On'
    }));
  };

  const handleValueChange = (roomId, deviceId, value) => {
    updateDevice(roomId, deviceId, (device) => ({ ...device, value }));
  };

  const handleRename = (roomId, deviceId, name) => {
    updateDevice(roomId, deviceId, (device) => ({ ...device, name }));
  };

  const handleReset = (roomId, deviceId) => {
    const defaults = deviceDefaults[deviceId];
    if (!defaults) return;
    updateDevice(roomId, deviceId, (device) => ({
      ...device,
      name: defaults.name,
      status: defaults.status,
      value: defaults.value
    }));
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Smart Home</p>
          <h1>Control Dashboard</h1>
          <p className="lede">Command every room, device, and setting from one fast panel.</p>
        </div>
        <div className="badge">In-memory · No backend</div>
      </header>

      <section className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Home Overview</p>
            <h2>Rooms at a glance</h2>
          </div>
          <div className="legend">
            <span className="dot on" /> Active
            <span className="dot off" /> Inactive
          </div>
        </div>
        <div className="grid rooms-grid">
          {activeByRoom.map((room) => (
            <button
              key={room.id}
              className={`card room-card ${selectedRoomId === room.id ? 'active' : ''}`}
              onClick={() => handleSelectRoom(room.id)}
            >
              <div className="card-top">
                <span className="pill">Room</span>
                <span className="count">{room.active}/{room.total} active</span>
              </div>
              <h3>{room.name}</h3>
              <div className="progress">
                <div
                  className="progress-bar"
                  style={{ width: `${(room.active / room.total) * 100}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      <div className="layout">
        <section className="panel stretch">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Room Control</p>
              <h2>Devices in {selectedRoom?.name || '—'}</h2>
            </div>
            <div className="room-tabs">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  className={`tab ${room.id === selectedRoomId ? 'active' : ''}`}
                  onClick={() => handleSelectRoom(room.id)}
                >
                  {room.name}
                </button>
              ))}
            </div>
          </div>

          <div className="device-list">
            {selectedRoom?.devices.map((device) => {
              const range = typeRanges[device.type] || typeRanges.Camera;
              const isSelected = selectedDeviceId === device.id;
              return (
                <div
                  key={device.id}
                  className={`card device-card ${isSelected ? 'active' : ''}`}
                  onClick={() => handleSelectDevice(selectedRoom.id, device.id)}
                >
                  <div className="card-top">
                    <span className="pill bold">{device.type}</span>
                    <span className={`status ${device.status === 'On' ? 'on' : 'off'}`}>
                      {device.status}
                    </span>
                  </div>
                  <div className="device-main">
                    <div>
                      <h3>{device.name}</h3>
                      <p className="muted">{range.unit === '°C' ? 'Climate' : 'Intensity'} control</p>
                    </div>
                    <button
                      className="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleDevice(selectedRoom.id, device.id);
                      }}
                    >
                      {device.status === 'On' ? 'Turn Off' : 'Turn On'}
                    </button>
                  </div>
                  <div className="slider-row" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="range"
                      min={range.min}
                      max={range.max}
                      step={range.step}
                      value={device.value}
                      onChange={(e) =>
                        handleValueChange(selectedRoom.id, device.id, Number(e.target.value))
                      }
                    />
                    <span className="slider-value">{device.value}{range.unit}</span>
                  </div>
                </div>
              );
            }) || <p className="muted">No devices in this room.</p>}
          </div>
        </section>

        <section className="panel side">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Device Settings</p>
              <h2>Details</h2>
            </div>
          </div>
          {selectedRoom && selectedDevice ? (
            <div className="card detail-card">
              <div className="detail-head">
                <span className="pill bold">{selectedDevice.type}</span>
                <span className={`status ${selectedDevice.status === 'On' ? 'on' : 'off'}`}>
                  {selectedDevice.status}
                </span>
              </div>
              <label className="field">
                <span>Device name</span>
                <input
                  value={selectedDevice.name}
                  onChange={(e) => handleRename(selectedRoom.id, selectedDevice.id, e.target.value)}
                />
              </label>
              <div className="field cols">
                <div>
                  <span className="muted">Room</span>
                  <p>{selectedRoom.name}</p>
                </div>
                <div>
                  <span className="muted">Value</span>
                  <p>{selectedDevice.value}{(typeRanges[selectedDevice.type] || typeRanges.Camera).unit}</p>
                </div>
              </div>
              <div className="field cols">
                <div>
                  <span className="muted">Default name</span>
                  <p>{deviceDefaults[selectedDevice.id]?.name || '—'}</p>
                </div>
                <div>
                  <span className="muted">Default value</span>
                  <p>
                    {deviceDefaults[selectedDevice.id]?.value}
                    {(typeRanges[selectedDevice.type] || typeRanges.Camera).unit}
                  </p>
                </div>
              </div>
              <div className="actions">
                <button
                  className="ghost"
                  onClick={() => handleToggleDevice(selectedRoom.id, selectedDevice.id)}
                >
                  {selectedDevice.status === 'On' ? 'Turn Off' : 'Turn On'}
                </button>
                <button
                  className="danger"
                  onClick={() => handleReset(selectedRoom.id, selectedDevice.id)}
                >
                  Reset to default
                </button>
              </div>
            </div>
          ) : (
            <div className="placeholder">Select a device to see details.</div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
