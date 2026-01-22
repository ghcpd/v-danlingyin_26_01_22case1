import { Room, Device } from './types';

export const initialRooms: Room[] = [
  { id: 'r1', name: 'Living Room' },
  { id: 'r2', name: 'Bedroom' },
  { id: 'r3', name: 'Kitchen' },
  { id: 'r4', name: 'Bathroom' },
];

export const initialDevices: Device[] = [
  { id: 'd1', name: 'Main Light', type: 'Light', status: 'On', value: 75, roomId: 'r1' },
  { id: 'd2', name: 'Smart Thermostat', type: 'Thermostat', status: 'On', value: 22, roomId: 'r1' },
  { id: 'd3', name: 'Security Camera', type: 'Camera', status: 'On', value: 0, roomId: 'r1' },
  { id: 'd4', name: 'Bedside Lamp', type: 'Light', status: 'Off', value: 50, roomId: 'r2' },
  { id: 'd5', name: 'Ceiling Light', type: 'Light', status: 'On', value: 100, roomId: 'r2' },
  { id: 'd6', name: 'Room Thermostat', type: 'Thermostat', status: 'On', value: 20, roomId: 'r2' },
  { id: 'd7', name: 'Counter Light', type: 'Light', status: 'On', value: 80, roomId: 'r3' },
  { id: 'd8', name: 'Mirror Light', type: 'Light', status: 'Off', value: 60, roomId: 'r4' },
];
