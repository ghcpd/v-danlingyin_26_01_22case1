export interface Room {
  id: string;
  name: string;
}

export interface Device {
  id: string;
  name: string;
  type: 'Light' | 'Thermostat' | 'Camera';
  status: 'On' | 'Off';
  value: number; // brightness for Light, temperature for Thermostat
  roomId: string;
}
