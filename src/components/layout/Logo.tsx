import { clsx } from 'clsx';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Logo({ size = 'md', className }: LogoProps) {
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const iconSize = size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-2xl';

  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <span className={iconSize} role="img" aria-label="OsitoPolar logo">🐻‍❄️</span>
      <span className={clsx('font-bold text-slate-900', textSize)}>
        Osito<span className="text-sky-500">Polar</span>
      </span>
    </div>
  );
}
