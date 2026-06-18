import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, CreditCard, Sliders } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { Card } from '../components/common/Card';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { getPlanLabel } from '../utils/formatters';
import type { SubscriptionPlan } from '../types';

const planColors: Record<SubscriptionPlan, 'sky' | 'green' | 'violet' | 'gray'> = {
  RENTING: 'sky',
  BOUGHT: 'green',
  BUSINESS: 'violet',
  NONE: 'gray',
};

export function Settings() {
  const { user, updateUser, updatePlan } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [tempMin, setTempMin] = useState(2);
  const [tempMax, setTempMax] = useState(8);
  const [humMin, setHumMin] = useState(30);
  const [humMax, setHumMax] = useState(60);

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    updateUser({ name, email });
    showToast('success', 'Perfil actualizado');
  }

  function handleSaveThresholds(e: React.FormEvent) {
    e.preventDefault();
    showToast('success', 'Umbrales globales guardados');
  }

  function handlePlanChange(plan: SubscriptionPlan) {
    updatePlan(plan);
    showToast('info', `Plan cambiado a: ${getPlanLabel(plan)}`);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 max-w-2xl"
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Configuración</h1>
        <p className="text-sm text-slate-500 mt-0.5">Gestiona tu cuenta y preferencias</p>
      </div>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <User className="w-4 h-4 text-sky-500" /> Perfil
        </h2>
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <Input label="Nombre completo" value={name} onChange={(e) => setName(e.target.value)} />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button type="submit" size="sm">Guardar cambios</Button>
        </form>
      </Card>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-sky-500" /> Plan actual
        </h2>
        <div className="flex items-center justify-between mb-4">
          <div>
            <Badge color={planColors[user?.plan ?? 'NONE']}>
              {getPlanLabel(user?.plan ?? 'NONE')}
            </Badge>
          </div>
          <Link to="/pricing">
            <Button variant="secondary" size="sm">Cambiar plan</Button>
          </Link>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Cambiar plan (pruebas)
          </p>
          <div className="flex flex-wrap gap-2">
            {(['NONE', 'RENTING', 'BOUGHT', 'BUSINESS'] as SubscriptionPlan[]).map((p) => (
              <button
                key={p}
                onClick={() => handlePlanChange(p)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                  user?.plan === p
                    ? 'bg-sky-500 text-white border-sky-500'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {getPlanLabel(p)}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-sky-500" /> Umbrales globales por defecto
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          Estos valores se aplicarán a nuevos dispositivos que agregues.
        </p>
        <form onSubmit={handleSaveThresholds} className="grid sm:grid-cols-2 gap-4">
          <Input label="Temp. mínima (°C)" type="number" value={tempMin} onChange={(e) => setTempMin(Number(e.target.value))} />
          <Input label="Temp. máxima (°C)" type="number" value={tempMax} onChange={(e) => setTempMax(Number(e.target.value))} />
          <Input label="Humedad mínima (%)" type="number" value={humMin} onChange={(e) => setHumMin(Number(e.target.value))} />
          <Input label="Humedad máxima (%)" type="number" value={humMax} onChange={(e) => setHumMax(Number(e.target.value))} />
          <div className="sm:col-span-2">
            <Button type="submit" size="sm">Guardar umbrales</Button>
          </div>
        </form>
      </Card>
    </motion.div>
  );
}
