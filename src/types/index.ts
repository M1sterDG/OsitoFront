export type SubscriptionPlan = 'NONE' | 'RENTING' | 'BOUGHT' | 'BUSINESS';
export type DeviceStatus = 'ONLINE' | 'OFFLINE';
export type AlertType = 'TEMP_HIGH' | 'TEMP_LOW' | 'HUMIDITY_HIGH' | 'HUMIDITY_LOW' | 'DEVICE_OFFLINE';

export interface User {
  id: string;
  name: string;
  email: string;
  plan: SubscriptionPlan;
  createdAt: string;
}

export interface Device {
  id: string;
  name: string;
  serialNumber: string;
  status: DeviceStatus;
  currentTemp: number | null;
  currentHumidity: number | null;
  lastHeartbeat: string;
  apiKey: string;
  userId: string;
}

export interface SensorReading {
  id: string;
  deviceId: string;
  temperature: number;
  humidity: number;
  timestamp: string;
}

export interface Alert {
  id: string;
  deviceId: string;
  deviceName: string;
  type: AlertType;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface DeviceThreshold {
  deviceId: string;
  tempMin: number;
  tempMax: number;
  humidityMin: number;
  humidityMax: number;
}

export interface DevicePosition {
  deviceId: string;
  x: number;
  y: number;
}

export interface Section {
  id: string;
  name: string;
  backgroundImage: string;
  devicePositions: DevicePosition[];
  userId: string;
  createdAt: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}
