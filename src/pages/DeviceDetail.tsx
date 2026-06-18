import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Thermometer, Droplets, CheckCircle, XCircle } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { useToast } from '../hooks/useToast';
import { getReadingsByDevice } from '../mocks/mockReadings';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Input } from '../components/common/Input';
import { TemperatureChart } from '../components/charts/TemperatureChart';
import { HumidityChart } from '../components/charts/HumidityChart';
import { formatTemp, formatHumidity, formatDateTime, timeAgo } from '../utils/formatters';
import type { DeviceThreshold } from '../types';

type RangeKey = '24h' | '7d' | '30d';
const RANGE_HOURS: Record<RangeKey, number> = { '24h': 24, '7d': 168, '30d': 720 };

export function DeviceDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { devices, thresholds, updateThreshold } = useAppData();
  const { showToast } = useToast();

  const device = devices.find((d) => d.id === id);
  const threshold = thresholds.find((t) => t.deviceId === id);
  const readings = getReadingsByDevice(id ?? '');

  const [range, setRange] = useState<RangeKey>('24h');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Omit<DeviceThreshold, 'deviceId'>>({
    tempMin: threshold?.tempMin ?? 2,
    tempMax: threshold?.tempMax ?? 8,
    humidityMin: threshold?.humidityMin ?? 30,
    humidityMax: threshold?.humidityMax ?? 60,
  });

  if (!device) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500">Dispositivo no encontrado</p>
        <Button variant="ghost" onClick={() => navigate('/devices')} className="mt-4">
          Volver a dispositivos
        </Button>
      </div>
    );
  }

  const tempOk =
    device.currentTemp !== null && threshold
      ? device.currentTemp >= threshold.tempMin && device.currentTemp <= threshold.tempMax
      : true;
  const humOk =
    device.currentHumidity !== null && threshold
      ? device.currentHumidity >= threshold.humidityMin && device.currentHumidity <= threshold.humidityMax
      : true;

  function handleSaveThreshold() {
    updateThreshold({ deviceId: device!.id, ...form });
    setEditing(false);
    showToast('success', 'Umbrales actualizados');
  }

  const recentReadings = readings.slice(-20).reverse();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 max-w-4xl"
    >
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" icon={<ArrowLeft className="w-4 h-4" />} onClick={() => navigate('/devices')}>
          Volver
        </Button>
      </div>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{device.name}</h1>
          <p className="text-sm text-slate-400 mt-0.5">{device.serialNumber}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`w-2.5 h-2.5 rounded-full ${device.status === 'ONLINE' ? 'bg-emerald-500 animate-pulse' : 'bg-red-400'}`} />
          <Badge color={device.status === 'ONLINE' ? 'green' : 'red'}>{device.status}</Badge>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Card className={`p-5 border-2 ${tempOk ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'}`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-slate-600">
              <Thermometer className="w-5 h-5" />
              <span className="text-sm font-medium">Temperatura</span>
            </div>
            {tempOk ? (
              <CheckCircle className="w-5 h-5 text-emerald-500" />
            ) : (
              <XCircle className="w-5 h-5 text-red-500" />
            )}
          </div>
          <p className={`text-4xl font-extrabold ${tempOk ? 'text-emerald-700' : 'text-red-600'}`}>
            {formatTemp(device.currentTemp)}
          </p>
          {threshold && (
            <p className="text-xs text-slate-500 mt-2">
              Rango: {threshold.tempMin}°C – {threshold.tempMax}°C
            </p>
          )}
        </Card>

        <Card className={`p-5 border-2 ${humOk ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'}`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-slate-600">
              <Droplets className="w-5 h-5" />
              <span className="text-sm font-medium">Humedad</span>
            </div>
            {humOk ? (
              <CheckCircle className="w-5 h-5 text-emerald-500" />
            ) : (
              <XCircle className="w-5 h-5 text-red-500" />
            )}
          </div>
          <p className={`text-4xl font-extrabold ${humOk ? 'text-emerald-700' : 'text-red-600'}`}>
            {formatHumidity(device.currentHumidity)}
          </p>
          {threshold && (
            <p className="text-xs text-slate-500 mt-2">
              Rango: {threshold.humidityMin}% – {threshold.humidityMax}%
            </p>
          )}
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-800">Configurar umbrales</h2>
          {!editing ? (
            <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>Editar</Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>Cancelar</Button>
              <Button size="sm" onClick={handleSaveThreshold}>Guardar</Button>
            </div>
          )}
        </div>
        {editing ? (
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Temp. mínima (°C)" type="number" value={form.tempMin} onChange={(e) => setForm({ ...form, tempMin: Number(e.target.value) })} />
            <Input label="Temp. máxima (°C)" type="number" value={form.tempMax} onChange={(e) => setForm({ ...form, tempMax: Number(e.target.value) })} />
            <Input label="Humedad mínima (%)" type="number" value={form.humidityMin} onChange={(e) => setForm({ ...form, humidityMin: Number(e.target.value) })} />
            <Input label="Humedad máxima (%)" type="number" value={form.humidityMax} onChange={(e) => setForm({ ...form, humidityMax: Number(e.target.value) })} />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            {[
              { label: 'Temp. min', value: `${threshold?.tempMin ?? '—'}°C` },
              { label: 'Temp. max', value: `${threshold?.tempMax ?? '—'}°C` },
              { label: 'Hum. min', value: `${threshold?.humidityMin ?? '—'}%` },
              { label: 'Hum. max', value: `${threshold?.humidityMax ?? '—'}%` },
            ].map((item) => (
              <div key={item.label} className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500 mb-1">{item.label}</p>
                <p className="font-semibold text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
        )}
      </Card>

      <div className="flex items-center gap-2">
        {(['24h', '7d', '30d'] as RangeKey[]).map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${range === r ? 'bg-sky-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
          >
            {r}
          </button>
        ))}
      </div>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-800 mb-4">Temperatura — últimas {range}</h2>
        <TemperatureChart readings={readings} tempMin={threshold?.tempMin} tempMax={threshold?.tempMax} rangeHours={RANGE_HOURS[range]} />
      </Card>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-800 mb-4">Humedad — últimas {range}</h2>
        <HumidityChart readings={readings} humMin={threshold?.humidityMin} humMax={threshold?.humidityMax} rangeHours={RANGE_HOURS[range]} />
      </Card>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-800 mb-4">Historial reciente</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-100">
                <th className="pb-2 font-medium pr-6">Timestamp</th>
                <th className="pb-2 font-medium pr-6">Temperatura</th>
                <th className="pb-2 font-medium">Humedad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recentReadings.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="py-2 pr-6 text-slate-600 font-mono text-xs">{formatDateTime(r.timestamp)}</td>
                  <td className="py-2 pr-6 font-medium text-slate-900">{formatTemp(r.temperature)}</td>
                  <td className="py-2 text-slate-600">{formatHumidity(r.humidity)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="text-xs text-slate-400 text-right">Última actualización: {timeAgo(device.lastHeartbeat)}</p>
    </motion.div>
  );
}
