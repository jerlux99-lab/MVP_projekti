// src/App.tsx
import React, { useState, useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { Wallet, ArrowUpCircle, ArrowDownCircle, Plus } from 'lucide-react';

import { historyData, expenseCategories, recentTransactions, Transaction } from './mockData';
import { StatCard } from './components/StatCard';
import { TransactionList } from './components/TransactionList';
import { AddTransactionModal } from './components/AddTransactionModal';

const formatCurrency = (value: number) => 
  new Intl.NumberFormat('fi-FI', { style: 'currency', currency: 'EUR' }).format(value);

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(recentTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // UUSI: Tila valitulle kategorialle
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // LOGIIKKA: Lasketaan KPI-luvut (nämä lasketaan aina KAIKISTA transaktioista)
  const stats = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
      
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const baseBalance = 14500; 
    const currentBalance = baseBalance + income - expenses;

    return { balance: currentBalance, income, expenses };
  }, [transactions]);

  // LOGIIKKA: Suodatetaan lista näytettäväksi
  const filteredTransactions = useMemo(() => {
    if (!selectedCategory) return transactions;
    return transactions.filter(t => t.category === selectedCategory);
  }, [transactions, selectedCategory]);

  const handleAddTransaction = (newTx: Omit<Transaction, 'id' | 'date'>) => {
    const transaction: Transaction = {
      ...newTx,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
    };
    setTransactions(prev => [transaction, ...prev]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // UUSI: Klikkaus piirakkakaavioon
  const handlePieClick = (data: any) => {
    // Jos klikataan samaa, poistetaan valinta. Muuten valitaan uusi.
    if (selectedCategory === data.name) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(data.name);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Smart Finance</h1>
            <p className="text-slate-500 mt-1">Reaaliaikainen talouden seuranta.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all font-medium"
            >
              <Plus size={18} />
              <span>Lisää uusi</span>
            </button>
            <button className="p-2 bg-white rounded-full shadow-sm hover:shadow transition-all border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                JS
              </div>
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Arvioitu saldo" value={formatCurrency(stats.balance)} icon={Wallet} trend="+2.4%" colorTheme="indigo" />
          <StatCard label="Tulot (yht)" value={formatCurrency(stats.income)} icon={ArrowUpCircle} colorTheme="emerald" />
          <StatCard label="Menot (yht)" value={formatCurrency(stats.expenses)} icon={ArrowDownCircle} colorTheme="rose" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Saldon kehitys (6kk)</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historyData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(value) => `${value / 1000}k€`} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} formatter={(value: number | undefined) => value !== undefined ? [formatCurrency(value), 'Saldo'] : ['', 'Saldo']} />
                  <Line type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={4} dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Kulutusjakauma</h3>
            <p className="text-xs text-slate-400 mb-4">Klikkaa lohkoa suodattaaksesi listan.</p>
            <div className="h-[280px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={expenseCategories} 
                    innerRadius={60} 
                    outerRadius={100} 
                    paddingAngle={5} 
                    dataKey="value"
                    onClick={handlePieClick} // TÄSSÄ on taika!
                    className="cursor-pointer outline-none" // Lisää hiiren osoittimen (pointer)
                  >
                    {expenseCategories.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color} 
                        stroke={selectedCategory === entry.name ? "#000" : "none"} // Korostetaan valittua mustalla reunalla
                        strokeWidth={2}
                        className="transition-all duration-300 hover:opacity-80"
                      />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number | undefined) => value !== undefined ? formatCurrency(value) : ''} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 pb-10">
            <TransactionList 
              transactions={filteredTransactions} // Lähetetään suodatettu lista
              onDelete={handleDeleteTransaction}
              selectedCategory={selectedCategory} // Lähetetään valintatieto
              onClearFilter={() => setSelectedCategory(null)} // Reset-funktio
            />
        </div>

      </div>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddTransaction}
      />
    </div>
  );
};

export default App;