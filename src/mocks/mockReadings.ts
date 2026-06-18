import type { SensorReading } from '../types';

function generateReadings(
  deviceId: string,
  baseTempC: number,
  baseHumidity: number,
  tempVariance: number,
  humVariance: number,
  spikes: { hoursAgo: number; tempDelta: number }[]
): SensorReading[] {
  const readings: SensorReading[] = [];
  const now = Date.now();
  const totalMinutes = 48 * 60;
  const interval = 5;

  for (let i = 0; i < totalMinutes / interval; i++) {
    const timestamp = new Date(now - i * interval * 60 * 1000).toISOString();
    const hoursAgo = (i * interval) / 60;

    let tempOffset = (Math.random() - 0.5) * tempVariance * 2;
    let humOffset = (Math.random() - 0.5) * humVariance * 2;

    for (const spike of spikes) {
      const diff = Math.abs(hoursAgo - spike.hoursAgo);
      if (diff < 0.5) {
        tempOffset += spike.tempDelta * (1 - diff / 0.5);
      }
    }

    readings.push({
      id: `${deviceId}-r-${i}`,
      deviceId,
      temperature: parseFloat((baseTempC + tempOffset).toFixed(2)),
      humidity: parseFloat(Math.max(0, Math.min(100, baseHumidity + humOffset)).toFixed(1)),
      timestamp,
    });
  }

  return readings.reverse();
}

export const mockReadings: SensorReading[] = [
  ...generateReadings('dev-001', 4.0, 41, 0.8, 4, [
    { hoursAgo: 3, tempDelta: 5.2 },
    { hoursAgo: 18, tempDelta: -1.5 },
    { hoursAgo: 36, tempDelta: 4.8 },
  ]),
  ...generateReadings('dev-002', -18.0, 29, 0.6, 3, [
    { hoursAgo: 6, tempDelta: 8.5 },
    { hoursAgo: 24, tempDelta: -7.0 },
    { hoursAgo: 42, tempDelta: 9.2 },
  ]),
  ...generateReadings('dev-003', 1.8, 56, 0.5, 5, [
    { hoursAgo: 8, tempDelta: 4.0 },
    { hoursAgo: 30, tempDelta: -2.5 },
  ]),
  ...generateReadings('dev-004', 6.1, 44, 0.7, 4, [
    { hoursAgo: 2.5, tempDelta: 3.5 },
  ]),
  ...generateReadings('dev-005', 5.0, 38, 0.9, 4, [
    { hoursAgo: 10, tempDelta: 4.2 },
    { hoursAgo: 40, tempDelta: 3.8 },
  ]),
  ...generateReadings('dev-006', -20.0, 25, 0.7, 3, [
    { hoursAgo: 15, tempDelta: 12.0 },
    { hoursAgo: 38, tempDelta: -8.0 },
  ]),
];

export function getReadingsByDevice(deviceId: string): SensorReading[] {
  return mockReadings.filter((r) => r.deviceId === deviceId);
}
