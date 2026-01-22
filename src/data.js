const baseRooms = [
  {
    id: 'living',
    name: 'Living Room',
    devices: [
      { id: 'dev-living-light', name: 'Ceiling Glow', type: 'Light', status: 'On', value: 70 },
      { id: 'dev-living-thermo', name: 'Climate Core', type: 'Thermostat', status: 'On', value: 22 },
      { id: 'dev-living-cam', name: 'Corner Cam', type: 'Camera', status: 'Off', value: 0 }
    ]
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    devices: [
      { id: 'dev-kitchen-light', name: 'Prep Lights', type: 'Light', status: 'Off', value: 0 },
      { id: 'dev-kitchen-cam', name: 'Pantry Eye', type: 'Camera', status: 'On', value: 100 },
      { id: 'dev-kitchen-thermo', name: 'Heat Guard', type: 'Thermostat', status: 'On', value: 21 }
    ]
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    devices: [
      { id: 'dev-bedroom-light', name: 'Halo Lamp', type: 'Light', status: 'Off', value: 0 },
      { id: 'dev-bedroom-thermo', name: 'Night Temp', type: 'Thermostat', status: 'On', value: 20 }
    ]
  },
  {
    id: 'entryway',
    name: 'Entryway',
    devices: [
      { id: 'dev-entry-light', name: 'Welcome Beam', type: 'Light', status: 'On', value: 80 },
      { id: 'dev-entry-cam', name: 'Door Cam', type: 'Camera', status: 'On', value: 100 }
    ]
  }
];

export const initialRooms = baseRooms.map((room) => ({
  ...room,
  devices: room.devices.map((device) => ({ ...device }))
}));

export const deviceDefaults = baseRooms.reduce((acc, room) => {
  room.devices.forEach((device) => {
    acc[device.id] = { ...device };
  });
  return acc;
}, {});
