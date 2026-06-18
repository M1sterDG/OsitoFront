import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Thermometer, Droplets, WifiOff, CheckCheck, Check } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { useToast } from '../hooks/useToast';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { timeAgo } from '../utils/formatters';
import type { Alert, AlertType } from '../types';

type FilterType = 'all' | 'unread' | AlertType;

const alertIcons: Record<AlertType, React.ReactNode> = {
  TEMP_HIGH: <Thermometer className="w-5 h-5 text-red-500" />,
  TEMP_LOW: <Thermometer className="w-5 h-5 text-blue-500" />,
  HUMIDITY_HIGH: <Droplets className="w-5 h-5 text-blue-500" />,
  HUMIDITY_LOW: <Droplets className="w-5 h-5 text-amber-500" />,
  DEVICE_OFFLINE: <WifiOff className="w-5 h-5 text-slate-500" />,
};

const alertBgMap: Record<AlertType, string> = {
  TEMP_HIGH: 'bg-red-50 border-red-100',
  TEMP_LOW: 'bg-blue-50 border-blue-100',
  HUMIDITY_HIGH: 'bg-blue-50 border-blue-100',
  HUMIDITY_LOW: 'bg-amber-50 border-amber-100',
  DEVICE_OFFLINE: 'bg-slate-50 border-slate-100',
};

function AlertItem({ alert, onRead }: { alert: Alert; onRead: (id: string) => void }) {
  return (
    <div className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${alertBgMap[alert.type]} ${alert.isRead ? 'opacity-70' : ''}`}>
      <div className="shrink-0 mt-0.5">{alertIcons[alert.type]}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-800 font-medium">{alert.message}</p>
        <div className="flex items-center gap-3 mt-1.5">
          <p className="text-xs text-slate-400">{timeAgo(alert.timestamp)}</p>
          <Badge color={alert.isRead ? 'gray' : 'sky'}>
            {alert.isRead ? 'Leída' : 'No leída'}
          </Badge>
        </div>
      </div>
      {!alert.isRead && (
        <button
          onClick={() => onRead(alert.id)}
          className="shrink-0 p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
          aria-label="Marcar como leída"
        >
          <Check className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export function Alerts() {
  const { alerts, markAlertRead, markAllAlertsRead, unreadAlertsCount } = useAppData();
  const { showToast } = useToast();
  const [filter, setFilter] = useState<FilterType>('all');

  function handleMarkAll() {
    markAllAlertsRead();
    showToast('success', 'Todas las alertas marcadas como leídas');
  }

  const filtered = alerts.filter((a) => {
    if (filter === 'unread') return !a.isRead;
    if (filter !== 'all') return a.type === filter;
    return true;
  });

  const sortedFiltered = [...filtered].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const filterOptions: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'Todas' },
    { key: 'unread', label: `No leídas (${unreadAlertsCount})` },
    { key: 'TEMP_HIGH', label: 'Temp. alta' },
    { key: 'TEMP_LOW', label: 'Temp. baja' },
    { key: 'HUMIDITY_HIGH', label: 'Humedad alta' },
    { key: 'DEVICE_OFFLINE', label: 'Dispositivo offline' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 max-w-3xl"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Alertas</h1>
          <p className="text-sm text-slate-500 mt-0.5">{unreadAlertsCount} sin leer</p>
        </div>
        {unreadAlertsCount > 0 && (
          <Button
            variant="secondary"
            size="sm"
            icon={<CheckCheck className="w-4 h-4" />}
            onClick={handleMarkAll}
          >
            Marcar todas como leídas
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {filterOptions.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              filter === f.key
                ? 'bg-sky-500 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {sortedFiltered.length === 0 ? (
        <EmptyState
          icon={<Bell className="w-8 h-8" />}
          title="Sin alertas"
          description="No hay alertas que coincidan con el filtro seleccionado."
        />
      ) : (
        <div className="space-y-3">
          {sortedFiltered.map((alert) => (
            <AlertItem key={alert.id} alert={alert} onRead={markAlertRead} />
          ))}
        </div>
      )}
    </motion.div>
  );
}
