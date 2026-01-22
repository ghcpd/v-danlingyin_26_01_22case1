export type DeviceType = 'Light' | 'Thermostat' | 'Camera';
export type DeviceStatus = 'On' | 'Off';

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  status: DeviceStatus;
  value: number; // brightness (0-100) for Light, temperature for Thermostat, N/A for Camera
  roomId: string;
}

export interface Room {
  id: string;
  name: string;
}

export interface HomeState {
  rooms: Room[];
  devices: Device[];
  selectedRoomId: string | null;
  selectedDeviceId: string | null;
}

export interface HomeContextType extends HomeState {
  selectRoom: (roomId: string | null) => void;
  selectDevice: (deviceId: string | null) => void;
  toggleDevice: (deviceId: string) => void;
  adjustDeviceValue: (deviceId: string, value: number) => void;
  renameDevice: (deviceId: string, name: string) => void;
  resetDevice: (deviceId: string) => void;
  getActiveDeviceCount: (roomId: string) => number;
  getDevicesByRoom: (roomId: string) => Device[];
  getDeviceById: (deviceId: string) => Device | undefined;
}
