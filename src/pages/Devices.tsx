import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Cpu, Copy, Check, AlertTriangle } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { useToast } from '../hooks/useToast';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { Input } from '../components/common/Input';
import { EmptyState } from '../components/common/EmptyState';
import { formatTemp, formatHumidity, timeAgo } from '../utils/formatters';
import type { Device } from '../types';

export function Devices() {
  const { devices, addDevice } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [modalOpen, setModalOpen] = useState(false);
  const [newApiKey, setNewApiKey] = useState<{ device: Device; key: string } | null>(null);
  const [name, setName] = useState('');
  const [serial, setSerial] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Nombre requerido';
    if (!serial.trim()) errs.serial = 'Número de serie requerido';
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const device = addDevice(name.trim(), serial.trim());
    setModalOpen(false);
    setName('');
    setSerial('');
    setErrors({});
    setNewApiKey({ device, key: device.apiKey });
  }

  async function handleCopy(key: string) {
    await navigator.clipboard.writeText(key);
    setCopied(true);
    showToast('success', 'API Key copiada al portapapeles');
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dispositivos</h1>
          <p className="text-sm text-slate-500 mt-0.5">{devices.length} dispositivo{devices.length !== 1 ? 's' : ''} registrado{devices.length !== 1 ? 's' : ''}</p>
        </div>
        <Button icon={<Plus className="w-4 h-4" />} onClick={() => setModalOpen(true)}>
          Agregar dispositivo
        </Button>
      </div>

      {devices.length === 0 ? (
        <EmptyState
          icon={<Cpu className="w-8 h-8" />}
          title="Sin dispositivos"
          description="Agrega tu primer dispositivo ESP32 para empezar a monitorear."
          action={{ label: 'Agregar dispositivo', onClick: () => setModalOpen(true) }}
        />
      ) : (
        <div className="grid gap-4">
          {devices.map((device) => (
            <Card
              key={device.id}
              hover
              onClick={() => navigate(`/devices/${device.id}`)}
              className="p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                    <Cpu className="w-5 h-5 text-sky-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 truncate">{device.name}</p>
                    <p className="text-xs text-slate-400">{device.serialNumber}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${device.status === 'ONLINE' ? 'bg-emerald-500 animate-pulse' : 'bg-red-400'}`} />
                    <Badge color={device.status === 'ONLINE' ? 'green' : 'red'}>
                      {device.status}
                    </Badge>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium text-slate-900">{formatTemp(device.currentTemp)}</span>
                    <span className="text-slate-400 mx-1">·</span>
                    <span className="text-slate-600">💧 {formatHumidity(device.currentHumidity)}</span>
                  </div>
                  <p className="text-xs text-slate-400">{timeAgo(device.lastHeartbeat)}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Agregar dispositivo">
        <form onSubmit={handleAdd} className="space-y-4">
          <Input
            label="Nombre del dispositivo"
            placeholder="Refrigerador principal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
          />
          <Input
            label="Número de serie"
            placeholder="ESP32-OP-007"
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
            error={errors.serial}
          />
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" className="flex-1" onClick={() => setModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="flex-1">Agregar</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={newApiKey !== null} onClose={() => setNewApiKey(null)} title="Dispositivo agregado">
        {newApiKey && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              El dispositivo <strong>{newApiKey.device.name}</strong> fue creado. Guarda la siguiente API Key — no se mostrará de nuevo.
            </p>
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500 mb-2 font-medium">API Key</p>
              <p className="font-mono text-sm text-slate-800 break-all">{newApiKey.key}</p>
            </div>
            <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-3">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700">Guarda esta clave en un lugar seguro. No se mostrará de nuevo.</p>
            </div>
            <Button
              className="w-full"
              icon={copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              onClick={() => handleCopy(newApiKey.key)}
            >
              {copied ? 'Copiado' : 'Copiar API Key'}
            </Button>
          </div>
        )}
      </Modal>
    </motion.div>
  );
}
