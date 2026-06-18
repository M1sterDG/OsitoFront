import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Bell, Map, BarChart3, Shield, Zap, Github, Twitter, Linkedin } from 'lucide-react';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Button } from '../components/common/Button';

const features = [
  {
    icon: <Activity className="w-6 h-6" />,
    title: 'Monitoreo 24/7',
    description: 'Lecturas de temperatura y humedad cada 5 minutos, disponibles en tiempo real desde cualquier dispositivo.',
  },
  {
    icon: <Bell className="w-6 h-6" />,
    title: 'Alertas inteligentes',
    description: 'Notificaciones automáticas cuando la temperatura o humedad salen del rango configurado.',
  },
  {
    icon: <Map className="w-6 h-6" />,
    title: 'Planos interactivos',
    description: 'Posiciona tus dispositivos sobre un plano de tu instalación y monitorea todo visualmente.',
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: 'Reportes históricos',
    description: 'Accede al historial completo de lecturas y analiza tendencias para optimizar tu cadena de frío.',
  },
];

const plans = [
  { name: 'Renta', price: '$9.99', note: '/mes', color: 'border-sky-200' },
  { name: 'Compra', price: '$199', note: 'pago único', color: 'border-sky-400', popular: true },
  { name: 'Business', price: 'Custom', note: 'empresa', color: 'border-violet-300' },
];

export function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 flex flex-col lg:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-2 bg-sky-50 text-sky-700 text-sm font-medium px-3 py-1.5 rounded-full border border-sky-200 mb-6">
            <Zap className="w-4 h-4" /> IoT para cadena de frío
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-5">
            Monitorea tu cadena de frío
            <span className="text-sky-500"> en tiempo real</span>
          </h1>
          <p className="text-lg text-slate-500 mb-8 max-w-xl mx-auto lg:mx-0">
            OsitoPolar conecta tu hardware ESP32 con una plataforma web profesional. Controla temperatura y humedad de todos tus equipos de refrigeración desde un solo lugar.
          </p>
          <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start">
            <Link to="/register">
              <Button size="lg">Empezar ahora — gratis</Button>
            </Link>
            <Link to="/pricing">
              <Button variant="secondary" size="lg">Ver planes</Button>
            </Link>
          </div>
          <div className="flex items-center gap-6 mt-8 justify-center lg:justify-start text-sm text-slate-500">
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-emerald-500" /> Sin tarjeta de crédito</span>
            <span className="flex items-center gap-1.5"><Activity className="w-4 h-4 text-sky-500" /> Setup en 5 minutos</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex-1 w-full max-w-lg"
        >
          <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl border border-sky-100 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-slate-700">Dashboard en vivo</span>
              <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                5 dispositivos online
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { label: 'Refrigerador principal', temp: '4.2°C', ok: true },
                { label: 'Congelador cocina', temp: '-18.3°C', ok: true },
                { label: 'Cámara fría almacén', temp: '1.8°C', ok: true },
                { label: 'Exhibidor bebidas', temp: 'OFFLINE', ok: false },
              ].map((d) => (
                <div key={d.label} className="bg-white rounded-xl p-3 border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className={`w-2 h-2 rounded-full ${d.ok ? 'bg-emerald-500 animate-pulse' : 'bg-red-400'}`} />
                    <span className="text-xs text-slate-500 truncate">{d.label}</span>
                  </div>
                  <p className={`text-lg font-bold ${d.ok ? 'text-slate-900' : 'text-slate-400'}`}>{d.temp}</p>
                </div>
              ))}
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs text-amber-700 font-medium">
              ⚠️ 4 alertas sin leer — temperatura fuera de rango
            </div>
          </div>
        </motion.div>
      </section>

      <section id="features" className="bg-sky-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Todo lo que necesitas</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Una plataforma completa para el monitoreo profesional de tu cadena de frío.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-5 border border-sky-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Planes simples y transparentes</h2>
          <p className="text-slate-500">Elige el plan que mejor se adapte a tu negocio.</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {plans.map((p) => (
            <div key={p.name} className={`relative bg-white rounded-xl border-2 ${p.color} p-6 text-center shadow-sm`}>
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-sky-500 text-white text-xs font-bold px-3 py-0.5 rounded-full">
                  Popular
                </span>
              )}
              <p className="font-semibold text-slate-700 mb-2">{p.name}</p>
              <p className="text-2xl font-extrabold text-slate-900">{p.price}</p>
              <p className="text-xs text-slate-400 mb-4">{p.note}</p>
              <Link to="/pricing">
                <Button variant="secondary" size="sm" className="w-full">Ver detalles</Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">© 2025 OsitoPolar · Todos los derechos reservados</p>
          <div className="flex items-center gap-4 text-slate-400">
            <a href="#" className="hover:text-slate-600 transition-colors" aria-label="GitHub"><Github className="w-5 h-5" /></a>
            <a href="#" className="hover:text-slate-600 transition-colors" aria-label="Twitter"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-slate-600 transition-colors" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
