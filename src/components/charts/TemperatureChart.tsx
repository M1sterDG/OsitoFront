import { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import type { SensorReading } from '../../types';

interface TemperatureChartProps {
  readings: SensorReading[];
  tempMin?: number;
  tempMax?: number;
  rangeHours?: number;
}

export function TemperatureChart({ readings, tempMin, tempMax, rangeHours = 24 }: TemperatureChartProps) {
  const data = useMemo(() => {
    const cutoff = Date.now() - rangeHours * 60 * 60 * 1000;
    return readings
      .filter((r) => new Date(r.timestamp).getTime() > cutoff)
      .map((r) => ({
        time: format(new Date(r.timestamp), 'HH:mm', { locale: es }),
        temp: r.temperature,
        timestamp: r.timestamp,
      }))
      .slice(-120);
  }, [readings, rangeHours]);

  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis
          dataKey="time"
          tick={{ fontSize: 11, fill: '#64748B' }}
          interval="preserveStartEnd"
        />
        <YAxis tick={{ fontSize: 11, fill: '#64748B' }} unit="°" />
        <Tooltip
          contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 12 }}
          formatter={(value: number) => [`${value.toFixed(1)}°C`, 'Temperatura']}
        />
        {tempMin !== undefined && (
          <ReferenceLine
            y={tempMin}
            stroke="#EF4444"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{ value: `Mín ${tempMin}°`, fontSize: 10, fill: '#EF4444', position: 'insideTopLeft' }}
          />
        )}
        {tempMax !== undefined && (
          <ReferenceLine
            y={tempMax}
            stroke="#EF4444"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{ value: `Máx ${tempMax}°`, fontSize: 10, fill: '#EF4444', position: 'insideTopLeft' }}
          />
        )}
        <Line
          type="monotone"
          dataKey="temp"
          stroke="#0EA5E9"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: '#0EA5E9' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

interface MultiDeviceChartProps {
  datasets: { deviceName: string; readings: SensorReading[]; color: string }[];
  rangeHours?: number;
}

const COLORS = ['#0EA5E9', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

export function MultiDeviceTemperatureChart({ datasets, rangeHours = 24 }: MultiDeviceChartProps) {
  const data = useMemo(() => {
    const cutoff = Date.now() - rangeHours * 60 * 60 * 1000;
    const timeMap = new Map<string, Record<string, number>>();

    datasets.forEach(({ deviceName, readings }) => {
      readings
        .filter((r) => new Date(r.timestamp).getTime() > cutoff)
        .forEach((r) => {
          const key = format(new Date(r.timestamp), 'HH:mm');
          const entry = timeMap.get(key) ?? {};
          entry[deviceName] = r.temperature;
          timeMap.set(key, entry);
        });
    });

    return Array.from(timeMap.entries())
      .map(([time, vals]) => ({ time, ...vals }))
      .slice(-60);
  }, [datasets, rangeHours]);

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#64748B' }} interval="preserveStartEnd" />
        <YAxis tick={{ fontSize: 11, fill: '#64748B' }} unit="°" />
        <Tooltip
          contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 12 }}
          formatter={(value: number, name: string) => [`${value.toFixed(1)}°C`, name]}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {datasets.map(({ deviceName }, i) => (
          <Line
            key={deviceName}
            type="monotone"
            dataKey={deviceName}
            stroke={COLORS[i % COLORS.length]}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 3 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
