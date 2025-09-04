import React from 'react';
import { useFinancial } from '../../context/FinancialContext';
import { useBudget } from '../../context/BudgetContext';
import { ChevronDown } from 'lucide-react';

export default function TopMetricsBar() {
  const { getTotalIncome, getTotalExpenses, getAccountBalance } = useFinancial();
  const { budgets, settings } = useBudget();

  const totalBudgeted = Object.values(budgets.expenses).reduce((sum, budget) => sum + budget, 0);
  const totalSpent = getTotalExpenses();
  const leftToBudget = -1220.00; // This would be calculated based on income vs budgeted amounts
  const leftToSpend = totalBudgeted - totalSpent;
  const endingBalance = getAccountBalance();

  const currencies = [
    { code: 'USD', symbol: '$' },
    { code: 'EUR', symbol: '€' },
    { code: 'GBP', symbol: '£' },
    { code: 'JPY', symbol: '¥' }
  ];

  return (
    <div className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 items-center">
          {/* Left for Budgeting */}
          <div className="text-center">
            <div className="text-xs text-gray-400 mb-1">LEFT FOR BUDGETING</div>
            <div className="text-xl font-bold text-red-400">
              {settings.currencySymbol} {Math.abs(leftToBudget).toFixed(2)}
            </div>
          </div>

          {/* Total Budgeted */}
          <div className="text-center">
            <div className="text-xs text-gray-400 mb-1">TOTAL BUDGETED</div>
            <div className="text-xl font-bold text-blue-400">
              {settings.currencySymbol} {totalBudgeted.toFixed(2)}
            </div>
          </div>

          {/* Left to Spend */}
          <div className="text-center">
            <div className="text-xs text-gray-400 mb-1">LEFT TO SPEND</div>
            <div className="text-xl font-bold text-green-400">
              {settings.currencySymbol} {leftToSpend.toFixed(2)}
            </div>
          </div>

          {/* Total Spent */}
          <div className="text-center">
            <div className="text-xs text-gray-400 mb-1">TOTAL SPENT</div>
            <div className="text-xl font-bold text-orange-400">
              {settings.currencySymbol} {totalSpent.toFixed(2)}
            </div>
          </div>

          {/* Ending Balance */}
          <div className="text-center">
            <div className="text-xs text-gray-400 mb-1">ENDING BALANCE</div>
            <div className="text-xl font-bold text-green-400">
              {settings.currencySymbol} {endingBalance.toFixed(2)}
            </div>
          </div>

          {/* Currency Symbol */}
          <div className="text-center">
            <div className="text-xs text-gray-400 mb-1">CURRENCY SYMBOL</div>
            <div className="relative">
              <select 
                className="bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white text-xl font-bold appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.currency}
                onChange={(e) => {
                  const selected = currencies.find(c => c.code === e.target.value);
                  // This would update the currency setting
                }}
              >
                {currencies.map(currency => (
                  <option key={currency.code} value={currency.code}>
                    {currency.symbol}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}