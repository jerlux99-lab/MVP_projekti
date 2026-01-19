// src/App.tsx
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { Wallet, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

// --- IMPORTIT ---
// Tuodaan data ja uudet komponentit
import { historyData, expenseCategories, currentStats, recentTransactions } from './mockData';
import { StatCard } from './components/StatCard';
import { TransactionList } from './components/TransactionList';

// Apufunktio valuutan muotoiluun
const formatCurrency = (value: number) => 
  new Intl.NumberFormat('fi-FI', { style: 'currency', currency: 'EUR' }).format(value);

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* --- HEADER --- */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Smart Finance</h1>
            <p className="text-slate-500 mt-1">Tervetuloa takaisin. Tässä on taloutesi yleiskatsaus.</p>
          </div>
          <button className="p-2 bg-white rounded-full shadow-sm hover:shadow transition-all border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
              JS
            </div>
          </button>
        </header>

        {/* --- KPI CARDS (Ylärivin kortit) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            label="Kokonaissaldo"
            value={formatCurrency(currentStats.totalBalance)}
            icon={Wallet}
            trend={currentStats.balanceChange}
            colorTheme="indigo"
          />
          <StatCard
            label="Tulot (kk)"
            value={formatCurrency(currentStats.monthlyIncome)}
            icon={ArrowUpCircle}
            colorTheme="emerald"
          />
          <StatCard
            label="Menot (kk)"
            value={formatCurrency(currentStats.monthlyExpenses)}
            icon={ArrowDownCircle}
            colorTheme="rose"
          />
        </div>

        {/* --- CHARTS (Graafit) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Viivakaavio: Saldon kehitys */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Saldon kehitys</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historyData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }} 
                    tickFormatter={(value) => `${value / 1000}k€`}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number | undefined) => [value !== undefined ? formatCurrency(value) : '', 'Saldo']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="balance" 
                    stroke="#6366f1" 
                    strokeWidth={4} 
                    dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Piirakkakaavio: Kulutusjakauma */}
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Kulutusjakauma</h3>
            <div className="h-[300px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseCategories as any}
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {expenseCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip 
                     formatter={(value: number | undefined) => value !== undefined ? formatCurrency(value) : ''}
                     contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 flex flex-wrap gap-2 justify-center">
                {expenseCategories.map((cat) => (
                  <div key={cat.name} className="flex items-center space-x-2 text-xs text-slate-600 bg-slate-50 px-2 py-1 rounded-lg">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }}></span>
                    <span>{cat.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* --- TRANSACTION LIST (Uusi osio) --- */}
        <div className="grid grid-cols-1">
            <TransactionList transactions={recentTransactions} />
        </div>

      </div>
    </div>
  );
};

export default App;