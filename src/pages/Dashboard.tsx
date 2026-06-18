import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Wifi, AlertTriangle, Thermometer, AlertCircle } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { useAuth } from '../hooks/useAuth';
import { getReadingsByDevice } from '../mocks/mockReadings';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { MultiDeviceTemperatureChart } from '../components/charts/TemperatureChart';
import { formatTemp, formatHumidity, timeAgo } from '../utils/formatters';

const CHART_COLORS = ['#0EA5E9', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
          <p className="text-sm text-slate-500">{label}</p>
        </div>
      </div>
    </Card>
  );
}

export function Dashboard() {
  const { devices, unreadAlertsCount, thresholds } = useAppData();
  const { user } = useAuth();
  const navigate = useNavigate();

  const onlineDevices = devices.filter((d) => d.status === 'ONLINE');
  const avgTemp =
    onlineDevices.length > 0
      ? (
          onlineDevices.reduce((acc, d) => acc + (d.currentTemp ?? 0), 0) /
          onlineDevices.length
        ).toFixed(1)
      : '—';

  const chartDatasets = devices
    .filter((d) => d.status === 'ONLINE')
    .slice(0, 6)
    .map((d, i) => ({
      deviceName: d.name,
      readings: getReadingsByDevice(d.id),
      color: CHART_COLORS[i % CHART_COLORS.length],
    }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Bienvenido, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-slate-500 text-sm mt-0.5">Resumen general de tu sistema de monitoreo</p>
      </div>

      {unreadAlertsCount > 0 && (
        <Link to="/alerts">
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 hover:bg-amber-100 transition-colors cursor-pointer">
            <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
            <p className="text-sm font-medium text-amber-800 flex-1">
              Tienes <strong>{unreadAlertsCount}</strong> alerta{unreadAlertsCount > 1 ? 's' : ''} sin leer
            </p>
            <span className="text-xs text-amber-600 font-medium">Ver alertas →</span>
          </div>
        </Link>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<Cpu className="w-5 h-5 text-sky-600" />}
          label="Total dispositivos"
          value={devices.length}
          color="bg-sky-50"
        />
        <StatCard
          icon={<Wifi className="w-5 h-5 text-emerald-600" />}
          label="Dispositivos online"
          value={onlineDevices.length}
          color="bg-emerald-50"
        />
        <StatCard
          icon={<AlertTriangle className="w-5 h-5 text-amber-600" />}
          label="Alertas activas"
          value={unreadAlertsCount}
          color="bg-amber-50"
        />
        <StatCard
          icon={<Thermometer className="w-5 h-5 text-violet-600" />}
          label="Temp. promedio"
          value={avgTemp !== '—' ? `${avgTemp}°C` : '—'}
          color="bg-violet-50"
        />
      </div>

      <div>
        <h2 className="text-base font-semibold text-slate-800 mb-3">Dispositivos</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {devices.map((device) => {
            const threshold = thresholds.find((t) => t.deviceId === device.id);
            const tempOk =
              device.currentTemp !== null && threshold
                ? device.currentTemp >= threshold.tempMin &&
                  device.currentTemp <= threshold.tempMax
                : true;

            return (
              <Card
                key={device.id}
                hover
                onClick={() => navigate(`/devices/${device.id}`)}
                className="p-5"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 truncate">{device.name}</p>
                    <p className="text-xs text-slate-400">{device.serialNumber}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        device.status === 'ONLINE'
                          ? 'bg-emerald-500 animate-pulse'
                          : 'bg-red-400'
                      }`}
                    />
                    <span
                      className={`text-xs font-medium ${
                        device.status === 'ONLINE' ? 'text-emerald-600' : 'text-red-500'
                      }`}
                    >
                      {device.status}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p
                      className={`text-2xl font-bold ${
                        device.currentTemp === null
                          ? 'text-slate-400'
                          : tempOk
                          ? 'text-emerald-600'
                          : 'text-red-500'
                      }`}
                    >
                      {formatTemp(device.currentTemp)}
                    </p>
                    <p className="text-sm text-slate-500 flex items-center gap-1 mt-0.5">
                      💧 {formatHumidity(device.currentHumidity)}
                    </p>
                  </div>
                  {!tempOk && device.currentTemp !== null && (
                    <Badge color="red">Fuera de rango</Badge>
                  )}
                </div>

                <p className="text-xs text-slate-400 mt-3">{timeAgo(device.lastHeartbeat)}</p>
              </Card>
            );
          })}
        </div>
      </div>

      <Card className="p-5">
        <h2 className="text-base font-semibold text-slate-800 mb-4">
          Temperatura últimas 24h — todos los dispositivos
        </h2>
        <MultiDeviceTemperatureChart datasets={chartDatasets} rangeHours={24} />
      </Card>
    </motion.div>
  );
}
