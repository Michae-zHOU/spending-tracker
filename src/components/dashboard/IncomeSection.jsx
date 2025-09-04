import React, { useState } from 'react';
import { useBudget } from '../../context/BudgetContext';
import { useFinancial } from '../../context/FinancialContext';
import { Plus } from 'lucide-react';

export default function IncomeSection() {
  const { settings } = useBudget();
  const { income, addIncomeEntry } = useFinancial();
  const [showAddForm, setShowAddForm] = useState(false);

  const incomeCategories = [
    { name: 'Salary (example)', expected: 1500.00, actual: 1500.00 },
    { name: 'Side Hustle', expected: 100.00, actual: 0.00 },
    { name: 'Freelance', expected: 0.00, actual: 0.00 },
    { name: 'Property', expected: 100.00, actual: 0.00 }
  ];

  const totalExpected = incomeCategories.reduce((sum, cat) => sum + cat.expected, 0);
  const totalActual = incomeCategories.reduce((sum, cat) => sum + cat.actual, 0);

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">INCOME</h3>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="text-blue-400 hover:text-blue-300 transition-colors"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <div className="mb-4">
        <div className="grid grid-cols-3 gap-4 text-xs text-gray-400 font-medium mb-2">
          <div></div>
          <div className="text-center">EXPECTED</div>
          <div className="text-center">ACTUAL</div>
        </div>
        
        <div className="space-y-2">
          {incomeCategories.map((category, index) => (
            <div key={index} className="grid grid-cols-3 gap-4 items-center text-sm">
              <div className="text-gray-300">{category.name}</div>
              <div className="text-center text-gray-400">
                {settings.currencySymbol} {category.expected.toFixed(2)}
              </div>
              <div className="text-center text-white">
                {settings.currencySymbol} {category.actual.toFixed(2)}
              </div>
            </div>
          ))}
          
          {/* Add empty rows for spacing like in the image */}
          {[...Array(4)].map((_, index) => (
            <div key={`empty-${index}`} className="grid grid-cols-3 gap-4 items-center text-sm">
              <div className="text-gray-600"></div>
              <div className="text-center text-gray-600">{settings.currencySymbol}</div>
              <div className="text-center text-gray-600">{settings.currencySymbol}</div>
            </div>
          ))}
          
          <hr className="border-gray-600 my-2" />
          
          <div className="grid grid-cols-3 gap-4 items-center text-sm font-semibold">
            <div className="text-white">TOTAL</div>
            <div className="text-center text-gray-400">
              {settings.currencySymbol} {totalExpected.toFixed(2)}
            </div>
            <div className="text-center text-white">
              {settings.currencySymbol} {totalActual.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {showAddForm && (
        <div className="border-t border-gray-700 pt-4">
          <div className="grid grid-cols-3 gap-2">
            <input
              type="text"
              placeholder="Income source"
              className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm text-white"
            />
            <input
              type="number"
              placeholder="Expected"
              className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm text-white"
            />
            <input
              type="number"
              placeholder="Actual"
              className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm text-white"
            />
          </div>
          <div className="flex justify-end mt-2 space-x-2">
            <button 
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1 text-xs text-gray-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}