import { useState, useRef, useCallback, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Edit3, Check, Upload, Thermometer, Droplets, ExternalLink } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { useToast } from '../hooks/useToast';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { formatTemp, formatHumidity } from '../utils/formatters';
import type { Section, DevicePosition } from '../types';

interface DeviceTooltip {
  deviceId: string;
  x: number;
  y: number;
}

export function SectionEditor() {
  const { id } = useParams<{ id: string }>();
  const isNew = !id || id === 'new';
  const navigate = useNavigate();
  const { sections, devices, addSection, updateSection } = useAppData();
  const { showToast } = useToast();

  const existingSection = isNew ? null : sections.find((s) => s.id === id);

  const [sectionName, setSectionName] = useState(existingSection?.name ?? '');
  const [backgroundImage, setBackgroundImage] = useState(existingSection?.backgroundImage ?? '');
  const [positions, setPositions] = useState<DevicePosition[]>(existingSection?.devicePositions ?? []);
  const [editMode, setEditMode] = useState(isNew);
  const [setupDone, setSetupDone] = useState(!isNew);
  const [nameError, setNameError] = useState('');
  const [activeTooltip, setActiveTooltip] = useState<DeviceTooltip | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [currentSection, setCurrentSection] = useState<Section | null>(existingSection ?? null);

  const canvasRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const positionedIds = new Set(positions.map((p) => p.deviceId));
  const unpositionedDevices = devices.filter((d) => !positionedIds.has(d.id));

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setBackgroundImage(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  }

  function handleSetup(e: React.FormEvent) {
    e.preventDefault();
    if (!sectionName.trim()) { setNameError('El nombre es requerido'); return; }
    setNameError('');

    if (isNew) {
      const newSec = addSection(sectionName.trim(), backgroundImage);
      setCurrentSection(newSec);
    }
    setSetupDone(true);
    setEditMode(true);
  }

  const handleCanvasDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      if (!editMode || !canvasRef.current) return;
      const deviceId = e.dataTransfer.getData('deviceId');
      if (!deviceId) return;

      const rect = canvasRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      const clampedX = Math.max(2, Math.min(98, x));
      const clampedY = Math.max(2, Math.min(98, y));

      setPositions((prev) => {
        const existing = prev.find((p) => p.deviceId === deviceId);
        if (existing) {
          return prev.map((p) => p.deviceId === deviceId ? { ...p, x: clampedX, y: clampedY } : p);
        }
        return [...prev, { deviceId, x: clampedX, y: clampedY }];
      });
      setDraggingId(null);
    },
    [editMode]
  );

  function handleMarkerDragStart(e: React.DragEvent, deviceId: string) {
    if (!editMode) return;
    e.dataTransfer.setData('deviceId', deviceId);
    setDraggingId(deviceId);
  }

  function handleSidebarDragStart(e: React.DragEvent, deviceId: string) {
    e.dataTransfer.setData('deviceId', deviceId);
    setDraggingId(deviceId);
  }

  function handleRemoveFromCanvas(deviceId: string) {
    setPositions((prev) => prev.filter((p) => p.deviceId !== deviceId));
  }

  function handleSave() {
    const sec = currentSection ?? existingSection;
    if (!sec) return;
    const updated: Section = {
      ...sec,
      name: sectionName,
      backgroundImage,
      devicePositions: positions,
    };
    updateSection(updated);
    setEditMode(false);
    showToast('success', 'Plano guardado exitosamente');
  }

  function handleMarkerClick(e: React.MouseEvent, deviceId: string) {
    if (editMode) return;
    e.stopPropagation();
    const rect = (e.target as HTMLElement).closest('[data-marker]')?.getBoundingClientRect();
    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!rect || !canvasRect) return;
    setActiveTooltip({ deviceId, x: rect.left - canvasRect.left, y: rect.top - canvasRect.top });
  }

  useEffect(() => {
    function handleClickOutside() { setActiveTooltip(null); }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  if (!setupDone) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md mx-auto pt-12 space-y-6"
      >
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" icon={<ArrowLeft className="w-4 h-4" />} onClick={() => navigate('/sections')}>
            Volver
          </Button>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Nuevo plano interactivo</h1>
          <p className="text-sm text-slate-500 mt-1">Configura el nombre y la imagen de fondo del plano.</p>
        </div>
        <Card className="p-6">
          <form onSubmit={handleSetup} className="space-y-5">
            <Input
              label="Nombre del plano"
              placeholder="Ej: Piso 1 – Cocina principal"
              value={sectionName}
              onChange={(e) => setSectionName(e.target.value)}
              error={nameError}
            />
            <div>
              <p className="text-sm font-medium text-slate-700 mb-2">Imagen de fondo (plano)</p>
              <div
                className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-sky-300 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                {backgroundImage ? (
                  <img src={backgroundImage} alt="Preview" className="max-h-40 mx-auto rounded-lg object-contain" />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-slate-400">
                    <Upload className="w-8 h-8" />
                    <p className="text-sm">Haz click para subir PNG, JPG o WebP</p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={handleImageUpload}
              />
            </div>
            <Button type="submit" className="w-full">
              {backgroundImage ? 'Abrir editor' : 'Continuar sin imagen'}
            </Button>
          </form>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] lg:h-[calc(100vh-2rem)] -m-4 lg:-m-8">
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" icon={<ArrowLeft className="w-4 h-4" />} onClick={() => navigate('/sections')}>
            Volver
          </Button>
          <h1 className="font-semibold text-slate-900 truncate">{sectionName}</h1>
        </div>
        <div className="flex items-center gap-2">
          {editMode ? (
            <Button size="sm" icon={<Check className="w-4 h-4" />} onClick={handleSave}>
              Guardar
            </Button>
          ) : (
            <Button variant="secondary" size="sm" icon={<Edit3 className="w-4 h-4" />} onClick={() => setEditMode(true)}>
              Editar
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div
          ref={canvasRef}
          className="flex-1 relative overflow-hidden bg-slate-100"
          onDragOver={(e) => { if (editMode) e.preventDefault(); }}
          onDrop={handleCanvasDrop}
          onClick={() => setActiveTooltip(null)}
        >
          {backgroundImage ? (
            <img src={backgroundImage} alt="Plano" className="w-full h-full object-contain" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-slate-300">
              <div className="text-center">
                <p className="text-lg font-medium mb-2">Sin imagen de fondo</p>
                <p className="text-sm">Los dispositivos se posicionan igual</p>
              </div>
            </div>
          )}

          {positions.map((pos) => {
            const device = devices.find((d) => d.id === pos.deviceId);
            if (!device) return null;
            const isDragging = draggingId === pos.deviceId;

            return (
              <div
                key={pos.deviceId}
                data-marker
                className="absolute"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: isDragging ? 50 : 10,
                }}
              >
                <div
                  draggable={editMode}
                  onDragStart={(e) => handleMarkerDragStart(e, pos.deviceId)}
                  onDragEnd={() => setDraggingId(null)}
                  onDoubleClick={() => { if (editMode) handleRemoveFromCanvas(pos.deviceId); }}
                  onClick={(e) => handleMarkerClick(e, pos.deviceId)}
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg
                    ${device.status === 'ONLINE' ? 'bg-white border-2 border-emerald-400' : 'bg-white border-2 border-red-400'}
                    ${editMode ? 'cursor-grab active:cursor-grabbing border-dashed opacity-90 hover:scale-110' : 'cursor-pointer hover:scale-110'}
                  `}
                  title={editMode ? `${device.name} — doble clic para quitar` : device.name}
                >
                  <Thermometer className={`w-5 h-5 ${device.status === 'ONLINE' ? 'text-emerald-500' : 'text-red-400'}`} />
                </div>

                {device.status === 'ONLINE' && !editMode && (
                  <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 animate-pulse border-2 border-white" />
                )}
              </div>
            );
          })}

          <AnimatePresence>
            {activeTooltip && (() => {
              const device = devices.find((d) => d.id === activeTooltip.deviceId);
              if (!device) return null;
              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute z-50 bg-white rounded-xl shadow-xl border border-slate-200 p-4 w-52"
                  style={{
                    left: Math.min(activeTooltip.x + 24, (canvasRef.current?.clientWidth ?? 600) - 220),
                    top: activeTooltip.y - 10,
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`w-2 h-2 rounded-full ${device.status === 'ONLINE' ? 'bg-emerald-500 animate-pulse' : 'bg-red-400'}`} />
                    <p className="font-semibold text-slate-900 text-sm truncate">{device.name}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs text-slate-500"><Thermometer className="w-3.5 h-3.5" /> Temperatura</span>
                      <span className="text-sm font-bold text-slate-900">{formatTemp(device.currentTemp)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs text-slate-500"><Droplets className="w-3.5 h-3.5" /> Humedad</span>
                      <span className="text-sm font-bold text-slate-900">{formatHumidity(device.currentHumidity)}</span>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="w-full mt-3"
                    icon={<ExternalLink className="w-3.5 h-3.5" />}
                    onClick={() => navigate(`/devices/${device.id}`)}
                  >
                    Ver detalle
                  </Button>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>

        <div className="w-56 bg-white border-l border-slate-200 flex flex-col shrink-0">
          <div className="px-4 py-3 border-b border-slate-100">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Dispositivos</p>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {editMode ? (
              <>
                {unpositionedDevices.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-4">Todos los dispositivos están en el plano</p>
                ) : (
                  unpositionedDevices.map((device) => (
                    <div
                      key={device.id}
                      draggable
                      onDragStart={(e) => handleSidebarDragStart(e, device.id)}
                      onDragEnd={() => setDraggingId(null)}
                      className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 bg-slate-50 cursor-grab active:cursor-grabbing hover:bg-sky-50 hover:border-sky-200 transition-all"
                    >
                      <Thermometer className="w-4 h-4 text-sky-500 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-800 truncate">{device.name}</p>
                        <Badge color={device.status === 'ONLINE' ? 'green' : 'red'} className="text-[10px]">
                          {device.status}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
                <p className="text-[10px] text-slate-400 text-center pt-2">Arrastra al plano para posicionar</p>
              </>
            ) : (
              devices.map((device) => {
                const positioned = positionedIds.has(device.id);
                return (
                  <div
                    key={device.id}
                    className={`flex items-center gap-2 p-2.5 rounded-lg border transition-all ${positioned ? 'border-emerald-200 bg-emerald-50' : 'border-slate-100 bg-white'}`}
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 ${device.status === 'ONLINE' ? 'bg-emerald-500' : 'bg-red-400'}`} />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-800 truncate">{device.name}</p>
                      <p className="text-[10px] text-slate-400">{positioned ? 'En plano' : 'Sin posicionar'}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <div className="px-4 py-2 bg-white border-t border-slate-200 flex items-center justify-between shrink-0">
        <p className="text-xs text-slate-500">
          {positions.length} dispositivo{positions.length !== 1 ? 's' : ''} posicionado{positions.length !== 1 ? 's' : ''}
          {editMode && ' — doble clic en un dispositivo para quitarlo del plano'}
        </p>
        <div className="md:hidden">
          <Badge color="yellow">Para mejor experiencia, usa desktop</Badge>
        </div>
      </div>
    </div>
  );
}
