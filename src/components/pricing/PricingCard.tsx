import { Check } from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import type { SubscriptionPlan } from '../../types';

interface PricingCardProps {
  plan: SubscriptionPlan;
  title: string;
  price: string;
  priceNote?: string;
  badge?: string;
  badgeColor?: 'sky' | 'green' | 'yellow' | 'red' | 'gray' | 'violet';
  features: string[];
  ctaLabel: string;
  onCta: () => void;
  isCurrentPlan?: boolean;
  highlight?: boolean;
  loading?: boolean;
}

export function PricingCard({
  title,
  price,
  priceNote,
  badge,
  badgeColor = 'sky',
  features,
  ctaLabel,
  onCta,
  isCurrentPlan,
  highlight,
  loading,
}: PricingCardProps) {
  return (
    <div
      className={clsx(
        'relative flex flex-col rounded-2xl border p-6 transition-all duration-200',
        highlight
          ? 'border-sky-400 shadow-xl shadow-sky-100 bg-gradient-to-b from-sky-50 to-white scale-105'
          : 'border-slate-200 bg-white shadow-sm',
        isCurrentPlan && 'ring-2 ring-emerald-400'
      )}
    >
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge color={badgeColor}>{badge}</Badge>
        </div>
      )}
      {isCurrentPlan && (
        <div className="absolute -top-3 right-4">
          <Badge color="green">Plan actual</Badge>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900 mb-1">{title}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-extrabold text-slate-900">{price}</span>
          {priceNote && <span className="text-sm text-slate-500">{priceNote}</span>}
        </div>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
            <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            {f}
          </li>
        ))}
      </ul>

      <Button
        variant={highlight ? 'primary' : 'secondary'}
        className="w-full"
        onClick={onCta}
        loading={loading}
        disabled={isCurrentPlan}
      >
        {isCurrentPlan ? 'Plan actual' : ctaLabel}
      </Button>
    </div>
  );
}
