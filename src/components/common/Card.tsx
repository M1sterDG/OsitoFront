import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

export function Card({ children, className, onClick, hover = false }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'bg-white rounded-xl border border-slate-200 shadow-sm',
        hover && 'transition-all duration-150 cursor-pointer hover:shadow-md hover:border-sky-200 hover:-translate-y-0.5',
        className
      )}
    >
      {children}
    </div>
  );
}
