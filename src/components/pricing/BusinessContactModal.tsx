import { useState } from 'react';
import { Mail, Phone, Clock, Building2, CheckCircle } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Logo } from '../layout/Logo';

interface BusinessContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BusinessContactModal({ isOpen, onClose }: BusinessContactModalProps) {
  const [form, setForm] = useState({ company: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  }

  function handleClose() {
    setSent(false);
    setForm({ company: '', email: '', phone: '', message: '' });
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg">
      <div className="-m-6">
        <div className="bg-gradient-to-br from-sky-600 to-sky-800 px-6 py-5 rounded-t-2xl">
          <Logo size="md" className="[&_span]:text-white" />
          <p className="text-sky-100 text-sm mt-1 font-medium">Soluciones Enterprise</p>
        </div>

        <div className="px-6 py-5">
          {sent ? (
            <div className="flex flex-col items-center py-8 text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">¡Solicitud enviada!</h3>
              <p className="text-slate-500 text-sm max-w-xs">
                Nos pondremos en contacto contigo en <strong>24 horas hábiles</strong> para coordinar una reunión.
              </p>
              <Button onClick={handleClose} className="mt-2">Cerrar</Button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-bold text-lg shrink-0">
                  AQ
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">Alejandro Quispe Mendoza</p>
                  <p className="text-xs text-slate-500 mb-2">Gerente de Soluciones Enterprise</p>
                  <div className="space-y-1">
                    <a href="mailto:ventas@ositopolar.com" className="flex items-center gap-1.5 text-xs text-sky-600 hover:underline">
                      <Mail className="w-3.5 h-3.5" /> ventas@ositopolar.com
                    </a>
                    <p className="flex items-center gap-1.5 text-xs text-slate-600">
                      <Phone className="w-3.5 h-3.5" /> +51 1 234 5678
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 text-xs text-slate-600">
                <Clock className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
                <div>
                  <p><strong>Lun–Vie:</strong> 9:00 AM – 6:00 PM (GMT-5, Lima)</p>
                  <p><strong>Sábados:</strong> 9:00 AM – 1:00 PM</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                  <Building2 className="w-4 h-4" /> El plan Business incluye
                </h4>
                <ul className="space-y-1.5">
                  {[
                    'Instalación profesional en su infraestructura',
                    'Configuración de planos interactivos de sus instalaciones',
                    'Capacitación al personal',
                    'Soporte técnico dedicado 24/7',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-slate-600">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 border-t border-slate-100 pt-4">
                <h4 className="text-sm font-semibold text-slate-700">Formulario de contacto</h4>
                <Input
                  label="Nombre de empresa"
                  placeholder="Empresa S.A.C."
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  required
                />
                <Input
                  label="Email corporativo"
                  type="email"
                  placeholder="contacto@empresa.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <Input
                  label="Teléfono"
                  placeholder="+51 999 999 999"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-slate-700">Descripción de necesidades</label>
                  <textarea
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 resize-none"
                    rows={3}
                    placeholder="Cuéntenos sobre su infraestructura y necesidades..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full" loading={loading}>
                  Enviar solicitud
                </Button>
              </form>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
