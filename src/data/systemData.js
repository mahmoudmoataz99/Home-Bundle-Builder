export const CAMERAS = [
  {
    id: 'cam-v4',
    name: 'Wyze Cam v4',
    tagline: 'The clearest Wyze Cam ever made.',
    icon: 'camV4',
    colors: ['White', 'Grey', 'Black'],
    listPrice: 35.98,
    price: 27.98,
    savePct: 22,
    qty: 1,
  },
  {
    id: 'cam-pan-v3',
    name: 'Wyze Cam Pan v3',
    tagline: '360° pan and 180° tilt security camera.',
    icon: 'camPan',
    colors: ['White', 'Black'],
    listPrice: 39.98,
    price: 34.98,
    savePct: 12,
    qty: 2,
  },
  {
    id: 'floodlight-v2',
    name: 'Wyze Cam Floodlight v2',
    tagline: '2K floodlight camera with a 160° wide-angle view for your garage.',
    icon: 'floodlight',
    colors: ['White', 'Black'],
    listPrice: 89.98,
    price: 69.98,
    savePct: 22,
    qty: 0,
  },
  {
    id: 'duo-doorbell',
    name: 'Wyze Duo Cam Doorbell',
    tagline: 'Two cameras. Two views. Double the porch protection.',
    icon: 'doorbell',
    colors: [],
    listPrice: null,
    price: 69.98,
    savePct: 0,
    qty: 0,
  },
  {
    id: 'battery-cam-pro',
    name: 'Wyze Battery Cam Pro',
    tagline: 'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
    icon: 'batteryCam',
    colors: ['White', 'Black'],
    listPrice: null,
    price: 89.98,
    savePct: 0,
    qty: 0,
  },
];

export const SENSORS = [
  {
    id: 'motion-sensor',
    name: 'Wyze Sense Motion Sensor',
    icon: 'motionSensor',
    listPrice: 59.98,
    price: 59.98,
    qty: 2,
  },
  {
    id: 'sense-hub',
    name: 'Wyze Sense Hub',
    required: true,
    icon: 'hub',
    listPrice: 29.92,
    price: 0,
    qty: 1,
  },
];

export const ACCESSORIES = [
  {
    id: 'sd-card',
    name: 'Wyze MicroSD Card (256GB)',
    icon: 'sdCard',
    listPrice: 41.96,
    price: 41.96,
    qty: 2,
  },
];

export const PLAN = {
  id: 'cam-unlimited',
  name: 'Cam Unlimited',
  listPrice: 12.99,
  price: 9.99,
  unit: '/mo',
};

export const SHIPPING = {
  name: 'Fast Shipping',
  listPrice: 5.99,
  price: 0,
};

export const STEPS = [
  { key: 'cameras', label: 'Choose your cameras', icon: 'camera' },
  { key: 'plan', label: 'Choose your plan', icon: 'shield' },
  { key: 'sensors', label: 'Choose your sensors', icon: 'sensor' },
  { key: 'extra', label: 'Add extra protection', icon: 'grid' },
];
