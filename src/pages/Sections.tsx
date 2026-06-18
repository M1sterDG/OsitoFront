import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Map, Cpu } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';

export function Sections() {
  const { sections, devices } = useAppData();
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Planos interactivos</h1>
          <p className="text-sm text-slate-500 mt-0.5">Posiciona tus dispositivos sobre planos de tus instalaciones</p>
        </div>
        <Button icon={<Plus className="w-4 h-4" />} onClick={() => navigate('/sections/new')}>
          Crear nuevo plano
        </Button>
      </div>

      {sections.length === 0 ? (
        <EmptyState
          icon={<Map className="w-8 h-8" />}
          title="Sin planos creados"
          description="Crea tu primer plano interactivo para visualizar tus dispositivos sobre un mapa de tu instalación."
          action={{ label: 'Crear plano', onClick: () => navigate('/sections/new') }}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sections.map((section) => {
            const positionedDevices = section.devicePositions.length;
            const deviceNames = section.devicePositions.map((p) => {
              const dev = devices.find((d) => d.id === p.deviceId);
              return dev?.name ?? p.deviceId;
            });

            return (
              <Card
                key={section.id}
                hover
                onClick={() => navigate(`/sections/${section.id}`)}
                className="overflow-hidden"
              >
                <div className="h-36 bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center relative">
                  {section.backgroundImage ? (
                    <img
                      src={section.backgroundImage}
                      alt={section.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Map className="w-12 h-12 text-sky-300" />
                  )}
                  {positionedDevices > 0 && (
                    <div className="absolute bottom-2 right-2 bg-white/90 rounded-lg px-2 py-1 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-sky-500" />
                      <span className="text-xs font-medium text-slate-700">{positionedDevices}</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-semibold text-slate-900 mb-1">{section.name}</p>
                  <p className="text-xs text-slate-500">
                    {positionedDevices === 0
                      ? 'Sin dispositivos mapeados'
                      : deviceNames.slice(0, 2).join(', ') +
                        (deviceNames.length > 2 ? ` +${deviceNames.length - 2} más` : '')}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
