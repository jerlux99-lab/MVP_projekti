// src/mockData.ts

export interface TransactionData {
  month: string;
  income: number;
  expenses: number;
  balance: number;
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
}

// Simuloidaan 6kk historia
export const historyData: TransactionData[] = [
  { month: 'Tammi', income: 4200, expenses: 3100, balance: 10500 },
  { month: 'Helmi', income: 4200, expenses: 2800, balance: 11900 },
  { month: 'Maalis', income: 4500, expenses: 3400, balance: 13000 },
  { month: 'Huhti', income: 4100, expenses: 2900, balance: 14200 },
  { month: 'Touko', income: 4300, expenses: 4100, balance: 14400 },
  { month: 'Kesä', income: 5800, expenses: 3200, balance: 17000 },
];

export const expenseCategories: CategoryData[] = [
  { name: 'Asuminen', value: 1200, color: '#6366f1' }, // Indigo
  { name: 'Ruoka', value: 650, color: '#ec4899' },    // Pink
  { name: 'Liikkuminen', value: 350, color: '#f59e0b' }, // Amber
  { name: 'Viihtyvyys', value: 250, color: '#10b981' }, // Emerald
  { name: 'Säästöt', value: 750, color: '#3b82f6' },   // Blue
];

export const currentStats = {
  totalBalance: 17000.50,
  monthlyIncome: 5800.00,
  monthlyExpenses: 3200.00,
  balanceChange: '+18%',
};

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: 'Ruoka' | 'Liikkuminen' | 'Asuminen' | 'Viihtyvyys' | 'Tulo' | 'Säästöt';
  type: 'income' | 'expense';
}

export const recentTransactions: Transaction[] = [
  { id: '1', description: 'K-Citymarket', amount: -124.50, date: '2024-03-15', category: 'Ruoka', type: 'expense' },
  { id: '2', description: 'Palkka', amount: 3200.00, date: '2024-03-14', category: 'Tulo', type: 'income' },
  { id: '3', description: 'Netflix', amount: -14.99, date: '2024-03-12', category: 'Viihtyvyys', type: 'expense' },
  { id: '4', description: 'ABC Bensa', amount: -65.00, date: '2024-03-10', category: 'Liikkuminen', type: 'expense' },
  { id: '5', description: 'Vuokra', amount: -850.00, date: '2024-03-01', category: 'Asuminen', type: 'expense' },
];