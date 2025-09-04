import React from 'react';
import { useBudget } from '../../context/BudgetContext';
import { useFinancial } from '../../context/FinancialContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6'];

export default function SummarySection() {
  const { settings } = useBudget();
  const { getTotalByCategory, getTotalIncome, getTotalExpenses } = useFinancial();

  const expensesByCategory = getTotalByCategory('expense');
  const totalIncome = getTotalIncome();
  const totalExpenses = getTotalExpenses();

  const summaryData = [
    { name: 'Expenses', value: 1220.00, color: '#ef4444' },
    { name: 'Bills', value: 800.00, color: '#f59e0b' },
    { name: 'Debt', value: 300.00, color: '#8b5cf6' },
    { name: 'Savings', value: 200.00, color: '#10b981' }
  ];

  const budgetData = [
    { category: 'Expenses', budget: 1220.00, actual: 985.00 },
    { category: 'Bills', budget: 800.00, actual: 700.00 },
    { category: 'Debt', budget: 300.00, actual: 300.00 },
    { category: 'Savings', budget: 200.00, actual: 150.00 },
    { category: 'Income', budget: 1720.00, actual: 2000.00 }
  ];

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">SUMMARY</h3>
        <label className="flex items-center space-x-2">
          <input type="checkbox" className="rounded border-gray-600 bg-gray-700" />
          <span className="text-sm text-gray-400">Show Income in Charts</span>
        </label>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Budget vs Actual Table */}
        <div>
          <div className="text-sm font-medium text-gray-400 mb-2">BUDGET / ACTUAL</div>
          <div className="space-y-2">
            {budgetData.map((item, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <span className="text-gray-300">{item.category}</span>
                <div className="flex space-x-4">
                  <span className="text-gray-400">{settings.currencySymbol} {item.budget.toFixed(2)}</span>
                  <span className="text-white">{settings.currencySymbol} {item.actual.toFixed(2)}</span>
                </div>
              </div>
            ))}
            <hr className="border-gray-600 my-2" />
            <div className="flex justify-between items-center text-sm font-semibold">
              <span className="text-white">TOTAL</span>
              <div className="flex space-x-4">
                <span className="text-gray-400">{settings.currencySymbol} 1,720.00</span>
                <span className="text-white">{settings.currencySymbol} 2,000.00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={summaryData}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {summaryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value, entry) => (
                  <span style={{ color: entry.color }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 text-xs text-gray-500">
        Add Categories to this in most used below and the summary will auto updated to reflect the actual spending in each category.
      </div>
    </div>
  );
}