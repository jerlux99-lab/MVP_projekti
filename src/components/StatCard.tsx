// src/components/StatCard.tsx
import React from 'react';
import { LucideIcon, MoreHorizontal } from 'lucide-react';
import { cn } from '../lib/utils';

type ColorTheme = 'indigo' | 'emerald' | 'rose' | 'amber';

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: string; // Valinnainen: jos annettu, näytetään trendi-badge
  colorTheme?: ColorTheme; // Oletuksena indigo
  className?: string;
}

// Määritellään väriteemat objektina, jotta koodi pysyy siistinä
const themeStyles = {
  indigo: {
    bg: 'bg-indigo-50',
    text: 'text-indigo-600',
    trendBg: 'bg-indigo-50', // Trendin tausta voi olla sama tai eri
    trendText: 'text-indigo-700',
  },
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    trendBg: 'bg-emerald-50',
    trendText: 'text-emerald-700',
  },
  rose: {
    bg: 'bg-rose-50',
    text: 'text-rose-600',
    trendBg: 'bg-rose-50',
    trendText: 'text-rose-700',
  },
  amber: {
    bg: 'bg-amber-50',
    text: 'text-amber-600',
    trendBg: 'bg-amber-50',
    trendText: 'text-amber-700',
  },
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon: Icon,
  trend,
  colorTheme = 'indigo',
  className,
}) => {
  const theme = themeStyles[colorTheme];

  return (
    <div
      className={cn(
        "bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-40 transition-transform hover:scale-[1.01]",
        className
      )}
    >
      <div className="flex justify-between items-start">
        {/* Ikoni-pallo */}
        <div className={cn("p-3 rounded-xl", theme.bg, theme.text)}>
          <Icon size={24} />
        </div>

        {/* Oikea yläkulma: Joko trendi tai menu-valikko */}
        {trend ? (
          <span className={cn("text-xs font-medium px-2 py-1 rounded-full bg-green-50 text-green-700")}>
            {trend}
          </span>
        ) : (
          <MoreHorizontal size={20} className="text-slate-300 cursor-pointer hover:text-slate-400" />
        )}
      </div>

      <div>
        <p className="text-sm font-medium text-slate-400">{label}</p>
        <h2 className={cn("text-3xl font-bold mt-1", "text-slate-900")}>
          {value}
        </h2>
      </div>
    </div>
  );
};