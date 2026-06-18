import type { DeviceThreshold } from '../types';

export const mockMetrics: DeviceThreshold[] = [
  { deviceId: 'dev-001', tempMin: 2, tempMax: 8, humidityMin: 30, humidityMax: 60 },
  { deviceId: 'dev-002', tempMin: -25, tempMax: -15, humidityMin: 20, humidityMax: 50 },
  { deviceId: 'dev-003', tempMin: 0, tempMax: 5, humidityMin: 40, humidityMax: 70 },
  { deviceId: 'dev-004', tempMin: 2, tempMax: 8, humidityMin: 30, humidityMax: 60 },
  { deviceId: 'dev-005', tempMin: 2, tempMax: 8, humidityMin: 30, humidityMax: 60 },
  { deviceId: 'dev-006', tempMin: -25, tempMax: -15, humidityMin: 15, humidityMax: 40 },
];

export const defaultThresholds: Omit<DeviceThreshold, 'deviceId'> = {
  tempMin: 2,
  tempMax: 8,
  humidityMin: 30,
  humidityMax: 60,
};
