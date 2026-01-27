// src/components/TransactionList.tsx
import React from 'react';
import { ShoppingBag, Car, Home, Coffee, DollarSign, PiggyBank, ArrowUpRight, ArrowDownLeft, Trash2, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { Transaction } from '../mockData';

// --- Ikonit ja värit (samat kuin aiemmin) ---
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
  onDelete: (id: string) => void;
  // UUDET PROPSIT:
  selectedCategory: string | null;
  onClearFilter: () => void;
}

export const TransactionList: React.FC<TransactionListProps> = ({ 
  transactions, 
  onDelete, 
  selectedCategory, 
  onClearFilter 
}) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 transition-all">
      
      {/* Header: Muuttuu dynaamisesti suodatuksen mukaan */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          {selectedCategory ? (
            <>
              <span>Kategoria:</span>
              <span className={cn("px-2 py-1 rounded-lg text-sm bg-slate-100 text-slate-600")}>
                {selectedCategory}
              </span>
            </>
          ) : (
            "Viimeisimmät tapahtumat"
          )}
        </h3>

        {/* Tyhjennä suodatus -nappi */}
        {selectedCategory && (
          <button 
            onClick={onClearFilter}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 bg-indigo-50 px-3 py-1.5 rounded-full transition-colors"
          >
            <X size={14} />
            Näytä kaikki
          </button>
        )}
      </div>

      <div className="space-y-4">
        {transactions.length === 0 ? (
            <div className="text-center py-10">
                <p className="text-slate-400">Ei tapahtumia kategoriassa "{selectedCategory}".</p>
                <button onClick={onClearFilter} className="mt-2 text-indigo-600 text-sm font-medium">Tyhjennä suodatus</button>
            </div>
        ) : transactions.map((t) => {
          const Icon = getCategoryIcon(t.category);
          const isExpense = t.type === 'expense';

          return (
            <div key={t.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-all group cursor-default">
              <div className="flex items-center gap-4">
                <div className={cn("w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:scale-110", getCategoryColor(t.category))}>
                  <Icon size={20} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{t.description}</p>
                  <p className="text-sm text-slate-500">{t.date} • {t.category}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className={cn("font-bold", isExpense ? "text-slate-900" : "text-emerald-600")}>
                    {isExpense ? '-' : '+'}{Math.abs(t.amount).toFixed(2)} €
                    </p>
                    <div className="flex items-center justify-end gap-1 text-xs text-slate-400 mt-1">
                        {isExpense ? <ArrowDownLeft size={12}/> : <ArrowUpRight size={12}/>}
                        {isExpense ? 'Meno' : 'Tulo'}
                    </div>
                </div>
                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(t.id);
                    }}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"
                    title="Poista tapahtuma"
                >
                    <Trash2 size={18} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};