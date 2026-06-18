import { formatDistanceToNow, format } from 'date-fns';
import { es } from 'date-fns/locale';

export function formatTemp(temp: number | null): string {
  if (temp === null) return '—';
  return `${temp.toFixed(1)}°C`;
}

export function formatHumidity(hum: number | null): string {
  if (hum === null) return '—';
  return `${hum.toFixed(0)}%`;
}

export function timeAgo(dateStr: string): string {
  return formatDistanceToNow(new Date(dateStr), { addSuffix: true, locale: es });
}

export function formatDateTime(dateStr: string): string {
  return format(new Date(dateStr), 'dd/MM/yyyy HH:mm:ss');
}

export function formatTime(dateStr: string): string {
  return format(new Date(dateStr), 'HH:mm');
}

export function getTempColor(temp: number, min: number, max: number): string {
  if (temp < min) return 'text-blue-500';
  if (temp > max) return 'text-red-500';
  return 'text-emerald-500';
}

export function getTempBg(temp: number, min: number, max: number): string {
  if (temp < min) return 'bg-blue-50 border-blue-200';
  if (temp > max) return 'bg-red-50 border-red-200';
  return 'bg-emerald-50 border-emerald-200';
}

export function generateApiKey(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return 'op_' + Array.from({ length: 32 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function getPlanLabel(plan: string): string {
  const labels: Record<string, string> = {
    NONE: 'Sin plan',
    RENTING: 'Renta',
    BOUGHT: 'Compra',
    BUSINESS: 'Business',
  };
  return labels[plan] ?? plan;
}

export function getPlanColor(plan: string): string {
  const colors: Record<string, string> = {
    NONE: 'gray',
    RENTING: 'sky',
    BOUGHT: 'emerald',
    BUSINESS: 'violet',
  };
  return colors[plan] ?? 'gray';
}
