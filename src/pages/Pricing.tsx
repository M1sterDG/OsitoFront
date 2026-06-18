import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { PricingCard } from '../components/pricing/PricingCard';
import { BusinessContactModal } from '../components/pricing/BusinessContactModal';
import { Modal } from '../components/common/Modal';
import { Spinner } from '../components/common/Spinner';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import type { SubscriptionPlan } from '../types';

export function Pricing() {
  const { user, updatePlan, isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const [stripeLoading, setStripeLoading] = useState<SubscriptionPlan | null>(null);
  const [stripeModal, setStripeModal] = useState<{ plan: SubscriptionPlan; label: string } | null>(null);
  const [businessModalOpen, setBusinessModalOpen] = useState(false);

  async function handlePurchase(plan: SubscriptionPlan, label: string) {
    setStripeLoading(plan);
    await new Promise((r) => setTimeout(r, 500));
    setStripeLoading(null);
    setStripeModal({ plan, label });

    await new Promise((r) => setTimeout(r, 2000));
    updatePlan(plan);
    setStripeModal(null);
    showToast('success', `¡Plan ${label} activado exitosamente!`);
  }

  const rentingFeatures = [
    'Monitoreo en tiempo real',
    'Hasta 5 dispositivos',
    'Alertas por email',
    'Historial 30 días',
    'Dashboard web',
  ];

  const boughtFeatures = [
    ...rentingFeatures,
    'Dispositivos ilimitados',
    'Historial ilimitado',
    'Soporte prioritario',
    'Exportación de datos',
  ];

  const businessFeatures = [
    ...boughtFeatures,
    'Planos interactivos',
    'Instalación en infraestructura',
    'Soporte dedicado 24/7',
    'SLA 99.9%',
    'API personalizada',
  ];

  return (
    <div className="min-h-screen bg-white">
      {!isAuthenticated && <PublicNavbar />}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        {isAuthenticated && (
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 mb-8">
            <ArrowLeft className="w-4 h-4" /> Volver al dashboard
          </Link>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-extrabold text-slate-900 mb-3">Planes y precios</h1>
          <p className="text-slate-500 max-w-xl mx-auto">
            Elige el plan que mejor se adapte a las necesidades de tu negocio.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 items-start">
          <PricingCard
            plan="RENTING"
            title="Renta"
            price="$9.99"
            priceNote="/mes"
            features={rentingFeatures}
            ctaLabel="Suscribirse"
            onCta={() => handlePurchase('RENTING', 'Renta')}
            isCurrentPlan={user?.plan === 'RENTING'}
            loading={stripeLoading === 'RENTING'}
          />
          <PricingCard
            plan="BOUGHT"
            title="Compra"
            price="$199"
            priceNote="pago único"
            badge="Popular"
            badgeColor="sky"
            features={boughtFeatures}
            ctaLabel="Comprar ahora"
            onCta={() => handlePurchase('BOUGHT', 'Compra')}
            isCurrentPlan={user?.plan === 'BOUGHT'}
            highlight
            loading={stripeLoading === 'BOUGHT'}
          />
          <PricingCard
            plan="BUSINESS"
            title="Business"
            price="Custom"
            priceNote="precio personalizado"
            badge="Enterprise"
            badgeColor="violet"
            features={businessFeatures}
            ctaLabel="Contactar ventas"
            onCta={() => setBusinessModalOpen(true)}
            isCurrentPlan={user?.plan === 'BUSINESS'}
          />
        </div>
      </div>

      <BusinessContactModal isOpen={businessModalOpen} onClose={() => setBusinessModalOpen(false)} />

      <Modal isOpen={stripeModal !== null} onClose={() => {}} size="sm">
        {stripeModal && (
          <div className="flex flex-col items-center py-6 text-center gap-4">
            <Spinner size="lg" />
            <div>
              <p className="font-semibold text-slate-900">Redirigiendo a Stripe...</p>
              <p className="text-sm text-slate-500 mt-1">Procesando tu pago de forma segura</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
