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
} from 'recharts';
import { format } from 'date-fns';
import type { SensorReading } from '../../types';

interface HumidityChartProps {
  readings: SensorReading[];
  humMin?: number;
  humMax?: number;
  rangeHours?: number;
}

export function HumidityChart({ readings, humMin, humMax, rangeHours = 24 }: HumidityChartProps) {
  const data = useMemo(() => {
    const cutoff = Date.now() - rangeHours * 60 * 60 * 1000;
    return readings
      .filter((r) => new Date(r.timestamp).getTime() > cutoff)
      .map((r) => ({
        time: format(new Date(r.timestamp), 'HH:mm'),
        hum: r.humidity,
      }))
      .slice(-120);
  }, [readings, rangeHours]);

  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#64748B' }} interval="preserveStartEnd" />
        <YAxis tick={{ fontSize: 11, fill: '#64748B' }} unit="%" domain={[0, 100]} />
        <Tooltip
          contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 12 }}
          formatter={(value: number) => [`${value.toFixed(0)}%`, 'Humedad']}
        />
        {humMin !== undefined && (
          <ReferenceLine
            y={humMin}
            stroke="#EF4444"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{ value: `Mín ${humMin}%`, fontSize: 10, fill: '#EF4444', position: 'insideTopLeft' }}
          />
        )}
        {humMax !== undefined && (
          <ReferenceLine
            y={humMax}
            stroke="#EF4444"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{ value: `Máx ${humMax}%`, fontSize: 10, fill: '#EF4444', position: 'insideTopLeft' }}
          />
        )}
        <Line
          type="monotone"
          dataKey="hum"
          stroke="#06B6D4"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: '#06B6D4' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
