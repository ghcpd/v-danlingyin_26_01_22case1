import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { HomeContextType, Device } from '../types';
import { initialRooms, initialDevices, getDefaultDeviceValue } from '../data/mockData';

const HomeContext = createContext<HomeContextType | undefined>(undefined);

export const HomeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rooms] = useState(initialRooms);
  const [devices, setDevices] = useState<Device[]>(initialDevices);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);

  const selectRoom = useCallback((roomId: string | null) => {
    setSelectedRoomId(roomId);
    setSelectedDeviceId(null);
  }, []);

  const selectDevice = useCallback((deviceId: string | null) => {
    setSelectedDeviceId(deviceId);
  }, []);

  const toggleDevice = useCallback((deviceId: string) => {
    setDevices((prev) =>
      prev.map((device) =>
        device.id === deviceId
          ? { ...device, status: device.status === 'On' ? 'Off' : 'On' }
          : device
      )
    );
  }, []);

  const adjustDeviceValue = useCallback((deviceId: string, value: number) => {
    setDevices((prev) =>
      prev.map((device) =>
        device.id === deviceId ? { ...device, value } : device
      )
    );
  }, []);

  const renameDevice = useCallback((deviceId: string, name: string) => {
    setDevices((prev) =>
      prev.map((device) =>
        device.id === deviceId ? { ...device, name } : device
      )
    );
  }, []);

  const resetDevice = useCallback((deviceId: string) => {
    setDevices((prev) =>
      prev.map((device) =>
        device.id === deviceId
          ? {
              ...device,
              status: 'Off',
              value: getDefaultDeviceValue(device.type),
            }
          : device
      )
    );
  }, []);

  const getActiveDeviceCount = useCallback(
    (roomId: string) => {
      return devices.filter((d) => d.roomId === roomId && d.status === 'On').length;
    },
    [devices]
  );

  const getDevicesByRoom = useCallback(
    (roomId: string) => {
      return devices.filter((d) => d.roomId === roomId);
    },
    [devices]
  );

  const getDeviceById = useCallback(
    (deviceId: string) => {
      return devices.find((d) => d.id === deviceId);
    },
    [devices]
  );

  const value = useMemo<HomeContextType>(
    () => ({
      rooms,
      devices,
      selectedRoomId,
      selectedDeviceId,
      selectRoom,
      selectDevice,
      toggleDevice,
      adjustDeviceValue,
      renameDevice,
      resetDevice,
      getActiveDeviceCount,
      getDevicesByRoom,
      getDeviceById,
    }),
    [
      rooms,
      devices,
      selectedRoomId,
      selectedDeviceId,
      selectRoom,
      selectDevice,
      toggleDevice,
      adjustDeviceValue,
      renameDevice,
      resetDevice,
      getActiveDeviceCount,
      getDevicesByRoom,
      getDeviceById,
    ]
  );

  return <HomeContext.Provider value={value}>{children}</HomeContext.Provider>;
};

export const useHome = (): HomeContextType => {
  const context = useContext(HomeContext);
  if (!context) {
    throw new Error('useHome must be used within a HomeProvider');
  }
  return context;
};
