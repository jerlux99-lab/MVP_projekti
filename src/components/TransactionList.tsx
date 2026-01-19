// src/components/TransactionList.tsx
import React from 'react';
import { ShoppingBag, Car, Home, Coffee, DollarSign, PiggyBank, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import { Transaction } from '../mockData';

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Ruoka': return ShoppingBag;
    case 'Liikkuminen': return Car;
    case 'Asuminen': return Home;
    case 'Viihtyvyys': return Coffee;
    case 'Säästöt': return PiggyBank;
    case 'Tulo': return DollarSign;
    default: return DollarSign;
  }
};

const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Ruoka': return 'bg-pink-100 text-pink-600';
      case 'Liikkuminen': return 'bg-amber-100 text-amber-600';
      case 'Asuminen': return 'bg-indigo-100 text-indigo-600';
      case 'Viihtyvyys': return 'bg-emerald-100 text-emerald-600';
      case 'Tulo': return 'bg-green-100 text-green-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

interface TransactionListProps {
  transactions: Transaction[];
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h3 className="text-lg font-bold text-slate-800 mb-6">Viimeisimmät tapahtumat</h3>
      <div className="space-y-4">
        {transactions.map((t) => {
          const Icon = getCategoryIcon(t.category);
          const isExpense = t.type === 'expense';

          return (
            <div key={t.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors group cursor-default">
              <div className="flex items-center gap-4">
                {/* Ikonilaatikko */}
                <div className={cn("w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:scale-110", getCategoryColor(t.category))}>
                  <Icon size={20} />
                </div>
                
                {/* Tekstit */}
                <div>
                  <p className="font-semibold text-slate-900">{t.description}</p>
                  <p className="text-sm text-slate-500">{t.date} • {t.category}</p>
                </div>
              </div>

              {/* Summa */}
              <div className="text-right">
                <p className={cn("font-bold", isExpense ? "text-slate-900" : "text-emerald-600")}>
                  {isExpense ? '-' : '+'}{Math.abs(t.amount).toFixed(2)} €
                </p>
                <div className="flex items-center justify-end gap-1 text-xs text-slate-400 mt-1">
                    {isExpense ? <ArrowDownLeft size={12}/> : <ArrowUpRight size={12}/>}
                    {isExpense ? 'Meno' : 'Tulo'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};