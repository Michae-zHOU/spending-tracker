import React, { useState } from 'react';
import { useBudget } from '../../context/BudgetContext';
import { useFinancial } from '../../context/FinancialContext';
import { Plus } from 'lucide-react';

export default function ExpensesSection() {
  const { settings } = useBudget();
  const { transactions } = useFinancial();
  const [showAddForm, setShowAddForm] = useState(false);

  const expenseCategories = [
    { name: 'Groceries', budget: 300.00, actual: 150.00, leftToSpend: 150.00 },
    { name: 'Food', budget: 50.00, actual: 250.00, leftToSpend: -200.00 },
    { name: 'Entertainment', budget: 250.00, actual: 180.00, leftToSpend: 70.00 },
    { name: 'Rent', budget: 500.00, actual: 0.00, leftToSpend: 500.00 },
    { name: 'Utilities', budget: 200.00, actual: 0.00, leftToSpend: 200.00 },
    { name: 'Transport', budget: 50.00, actual: 0.00, leftToSpend: 50.00 },
    { name: 'Medical', budget: 50.00, actual: 0.00, leftToSpend: 50.00 },
    { name: 'Holidays', budget: 50.00, actual: 0.00, leftToSpend: 50.00 },
    { name: 'Clothing', budget: 50.00, actual: 0.00, leftToSpend: 50.00 },
    { name: 'Misc', budget: 100.00, actual: 0.00, leftToSpend: 100.00 }
  ];

  const totalBudget = expenseCategories.reduce((sum, cat) => sum + cat.budget, 0);
  const totalActual = expenseCategories.reduce((sum, cat) => sum + cat.actual, 0);
  const totalLeftToSpend = expenseCategories.reduce((sum, cat) => sum + cat.leftToSpend, 0);

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">EXPENSES</h3>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="text-blue-400 hover:text-blue-300 transition-colors"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <div className="mb-4">
        <div className="grid grid-cols-4 gap-4 text-xs text-gray-400 font-medium mb-2">
          <div></div>
          <div className="text-center">BUDGET</div>
          <div className="text-center">ACTUAL</div>
          <div className="text-center">LEFT TO SPEND</div>
        </div>
        
        <div className="space-y-2">
          {expenseCategories.map((category, index) => (
            <div key={index} className="grid grid-cols-4 gap-4 items-center text-sm">
              <div className="text-gray-300">{category.name}</div>
              <div className="text-center text-gray-400">
                {settings.currencySymbol} {category.budget.toFixed(2)}
              </div>
              <div className="text-center text-white">
                {settings.currencySymbol} {category.actual.toFixed(2)}
              </div>
              <div className={`text-center font-medium ${
                category.leftToSpend < 0 ? 'text-red-400' : 'text-green-400'
              }`}>
                {category.leftToSpend < 0 ? '-' : ''}{settings.currencySymbol} {Math.abs(category.leftToSpend).toFixed(2)}
              </div>
            </div>
          ))}
          
          {/* Add empty rows for additional categories */}
          {[...Array(3)].map((_, index) => (
            <div key={`empty-${index}`} className="grid grid-cols-4 gap-4 items-center text-sm">
              <div className="text-gray-600"></div>
              <div className="text-center text-gray-600">{settings.currencySymbol}</div>
              <div className="text-center text-gray-600">{settings.currencySymbol}</div>
              <div className="text-center text-gray-600">{settings.currencySymbol}</div>
            </div>
          ))}
          
          <hr className="border-gray-600 my-2" />
          
          <div className="grid grid-cols-4 gap-4 items-center text-sm font-semibold">
            <div className="text-white">TOTAL</div>
            <div className="text-center text-gray-400">
              {settings.currencySymbol} {totalBudget.toFixed(2)}
            </div>
            <div className="text-center text-white">
              {settings.currencySymbol} {totalActual.toFixed(2)}
            </div>
            <div className={`text-center font-medium ${
              totalLeftToSpend < 0 ? 'text-red-400' : 'text-green-400'
            }`}>
              {totalLeftToSpend < 0 ? '-' : ''}{settings.currencySymbol} {Math.abs(totalLeftToSpend).toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {showAddForm && (
        <div className="border-t border-gray-700 pt-4">
          <div className="grid grid-cols-4 gap-2">
            <input
              type="text"
              placeholder="Category name"
              className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm text-white"
            />
            <input
              type="number"
              placeholder="Budget"
              className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm text-white"
            />
            <input
              type="number"
              placeholder="Actual"
              className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm text-white"
            />
            <div className="text-center text-gray-400 text-sm py-1">Auto</div>
          </div>
          <div className="flex justify-end mt-2 space-x-2">
            <button 
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1 text-xs text-gray-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
              Add Category
            </button>
          </div>
        </div>
      )}
    </div>
  );
}