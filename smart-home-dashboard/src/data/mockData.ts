import { Room, Device } from '../types';

export const initialRooms: Room[] = [
  { id: 'room-1', name: 'Living Room' },
  { id: 'room-2', name: 'Bedroom' },
  { id: 'room-3', name: 'Kitchen' },
  { id: 'room-4', name: 'Bathroom' },
];

export const initialDevices: Device[] = [
  // Living Room devices
  { id: 'device-1', name: 'Ceiling Light', type: 'Light', status: 'On', value: 80, roomId: 'room-1' },
  { id: 'device-2', name: 'Floor Lamp', type: 'Light', status: 'Off', value: 50, roomId: 'room-1' },
  { id: 'device-3', name: 'Smart Thermostat', type: 'Thermostat', status: 'On', value: 72, roomId: 'room-1' },
  { id: 'device-4', name: 'Security Camera', type: 'Camera', status: 'On', value: 0, roomId: 'room-1' },

  // Bedroom devices
  { id: 'device-5', name: 'Bedside Lamp', type: 'Light', status: 'Off', value: 30, roomId: 'room-2' },
  { id: 'device-6', name: 'Main Light', type: 'Light', status: 'Off', value: 100, roomId: 'room-2' },
  { id: 'device-7', name: 'AC Thermostat', type: 'Thermostat', status: 'Off', value: 68, roomId: 'room-2' },

  // Kitchen devices
  { id: 'device-8', name: 'Kitchen Light', type: 'Light', status: 'On', value: 100, roomId: 'room-3' },
  { id: 'device-9', name: 'Under Cabinet Light', type: 'Light', status: 'Off', value: 60, roomId: 'room-3' },

  // Bathroom devices
  { id: 'device-10', name: 'Bathroom Light', type: 'Light', status: 'Off', value: 70, roomId: 'room-4' },
  { id: 'device-11', name: 'Exhaust Fan Camera', type: 'Camera', status: 'Off', value: 0, roomId: 'room-4' },
];

export const getDefaultDeviceValue = (type: Device['type']): number => {
  switch (type) {
    case 'Light':
      return 50;
    case 'Thermostat':
      return 70;
    case 'Camera':
      return 0;
    default:
      return 0;
  }
};
