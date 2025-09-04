import React from 'react';
import { useBudget } from '../../context/BudgetContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6'];

export default function ChartsGrid() {
  const { settings } = useBudget();

  const budgetVsActualData = [
    { category: 'Expenses', budget: 1220, actual: 985 },
    { category: 'Bills', budget: 800, actual: 300 },
    { category: 'Debts', budget: 300, actual: 100 },
    { category: 'Savings', budget: 200, actual: 600 },
    { category: 'Income', budget: 1720, actual: 2000 }
  ];

  const balanceOverviewData = [
    { month: 'Jan', balance: 800 },
    { month: 'Feb', balance: 850 },
    { month: 'Mar', balance: 900 },
    { month: 'Apr', balance: 870 },
    { month: 'May', balance: 920 },
    { month: 'Jun', balance: 950 },
    { month: 'Jul', balance: 980 },
    { month: 'Aug', balance: 1000 },
    { month: 'Sep', balance: 1150 }
  ];

  const dailyExpensesData = [
    { day: '1', amount: 25 },
    { day: '2', amount: 45 },
    { day: '3', amount: 30 },
    { day: '4', amount: 80 },
    { day: '5', amount: 20 },
    { day: '6', amount: 75 },
    { day: '7', amount: 35 },
    { day: '8', amount: 60 },
    { day: '9', amount: 40 },
    { day: '10', amount: 90 },
    { day: '11', amount: 25 },
    { day: '12', amount: 55 },
    { day: '13', amount: 70 },
    { day: '14', amount: 30 }
  ];

  const expenseBreakdownData = [
    { name: 'Groceries', value: 300, color: '#10b981' },
    { name: 'Entertainment', value: 250, color: '#f59e0b' },
    { name: 'Rent', value: 200, color: '#ef4444' },
    { name: 'Utilities', value: 150, color: '#3b82f6' },
    { name: 'Food', value: 85, color: '#8b5cf6' }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
      {/* Budget vs Actual */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">BUDGET VS ACTUAL</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={budgetVsActualData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="category" 
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: '1px solid #374151',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="budget" fill="#6b7280" />
            <Bar dataKey="actual" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Balance Overview */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">BALANCE OVERVIEW</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={balanceOverviewData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="month" 
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: '1px solid #374151',
                borderRadius: '8px'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="balance" 
              stroke="#10b981" 
              fill="#10b981"
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Daily Expenses Overview */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">DAILY EXPENSES OVERVIEW</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={dailyExpensesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="day" 
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: '1px solid #374151',
                borderRadius: '8px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="amount" 
              stroke="#ef4444" 
              strokeWidth={2}
              dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-2 text-center">
          <span className="text-sm text-gray-400">Daily Budget: {settings.currencySymbol}25.00</span>
        </div>
      </div>

      {/* Expenses Breakdown */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">EXPENSES BREAKDOWN</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={expenseBreakdownData}
              cx="50%"
              cy="50%"
              innerRadius={30}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {expenseBreakdownData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: '1px solid #374151',
                borderRadius: '8px'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap gap-2 mt-2">
          {expenseBreakdownData.map((entry, index) => (
            <div key={index} className="flex items-center text-xs">
              <div 
                className="w-3 h-3 rounded mr-1" 
                style={{ backgroundColor: entry.color }}
              ></div>
              <span className="text-gray-300">{entry.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}