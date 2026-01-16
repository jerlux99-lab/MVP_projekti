// src/App.tsx
import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { 
  Wallet, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  MoreHorizontal 
} from 'lucide-react';
import { historyData, expenseCategories, currentStats } from './mockData';

// Formatointi valuutalle (EUR)
const formatCurrency = (value: number) => 
  new Intl.NumberFormat('fi-FI', { style: 'currency', currency: 'EUR' }).format(value);

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-slate-800"><div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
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

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Saldo */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-40 transition-transform hover:scale-[1.01]">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                <Wallet size={24} />
              </div>
              <span className="text-xs font-medium px-2 py-1 bg-green-50 text-green-700 rounded-full">
                {currentStats.balanceChange}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Kokonaissaldo</p>
              <h2 className="text-3xl font-bold text-slate-900 mt-1">
                {formatCurrency(currentStats.totalBalance)}
              </h2>
            </div>
          </div>

          {/* Tulot */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-40 transition-transform hover:scale-[1.01]">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
                <ArrowUpCircle size={24} />
              </div>
              <MoreHorizontal size={20} className="text-slate-300 cursor-pointer" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Tulot (kk)</p>
              <h2 className="text-3xl font-bold text-emerald-600 mt-1">
                {formatCurrency(currentStats.monthlyIncome)}
              </h2>
            </div>
          </div>

          {/* Menot */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-40 transition-transform hover:scale-[1.01]">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-rose-50 rounded-xl text-rose-600">
                <ArrowDownCircle size={24} />
              </div>
              <MoreHorizontal size={20} className="text-slate-300 cursor-pointer" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Menot (kk)</p>
              <h2 className="text-3xl font-bold text-rose-600 mt-1">
                {formatCurrency(currentStats.monthlyExpenses)}
              </h2>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Line Chart: Balance History */}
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
                    formatter={(value: any) => [formatCurrency(value), 'Saldo']}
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

          {/* Pie Chart: Expenses */}
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Kulutusjakauma</h3>
            <div className="h-[300px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseCategories as any[]}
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
                     formatter={(value: any) => formatCurrency(value)}
                     contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              
              {/* Custom Legend */}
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
      </div>
    </div>
  );
};

export default App;