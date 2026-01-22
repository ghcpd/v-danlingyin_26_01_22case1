import React from 'react';
import { useHome } from '../context/HomeContext';

const HomeOverview: React.FC = () => {
  const { rooms, getActiveDeviceCount, getDevicesByRoom, selectRoom, selectedRoomId } = useHome();

  return (
    <div className="section home-overview">
      <h2>🏠 Home Overview</h2>
      <div className="room-list">
        {rooms.map((room) => {
          const activeCount = getActiveDeviceCount(room.id);
          const totalCount = getDevicesByRoom(room.id).length;
          const isSelected = selectedRoomId === room.id;

          return (
            <div
              key={room.id}
              className={`room-card ${isSelected ? 'selected' : ''}`}
              onClick={() => selectRoom(room.id)}
            >
              <h3>{room.name}</h3>
              <div className="device-count">
                <span className={`active-count ${activeCount > 0 ? 'has-active' : ''}`}>
                  {activeCount} active
                </span>
                <span className="total-count"> / {totalCount} devices</span>
              </div>
              <div className="status-indicator">
                {activeCount > 0 ? (
                  <span className="status-on">● Active</span>
                ) : (
                  <span className="status-off">○ All Off</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HomeOverview;
