import React, { useState } from 'react';
import { useBudget } from '../../context/BudgetContext';
import { Plus } from 'lucide-react';

export default function SavingsSection() {
  const { settings } = useBudget();
  const [showAddForm, setShowAddForm] = useState(false);

  const savingsData = [
    { name: 'House (example)', expected: 500.00, actual: 600.00 },
    { name: 'Holiday', expected: 25.00, actual: 0.00 },
    { name: 'Emergency Fund', expected: 200.00, actual: 0.00 }
  ];

  const totalExpected = savingsData.reduce((sum, saving) => sum + saving.expected, 0);
  const totalActual = savingsData.reduce((sum, saving) => sum + saving.actual, 0);

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">SAVINGS</h3>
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
          {savingsData.map((saving, index) => (
            <div key={index} className="grid grid-cols-3 gap-4 items-center text-sm">
              <div className="text-gray-300">{saving.name}</div>
              <div className="text-center text-gray-400">
                {settings.currencySymbol} {saving.expected.toFixed(2)}
              </div>
              <div className="text-center text-white">
                {settings.currencySymbol} {saving.actual.toFixed(2)}
              </div>
            </div>
          ))}
          
          {/* Add empty rows */}
          {[...Array(5)].map((_, index) => (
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

      <div className="mt-4 p-3 bg-gray-700 rounded text-xs text-gray-300">
        <div className="text-white font-medium mb-1">DEBT VS SAVINGS</div>
        <div className="flex justify-between">
          <span>Savings</span>
          <span className="text-green-400">{settings.currencySymbol}600.00</span>
        </div>
        <div className="flex justify-between">
          <span>Debt</span>
          <span className="text-red-400">{settings.currencySymbol}300.00</span>
        </div>
        <hr className="border-gray-600 my-2" />
        <div className="flex justify-between font-medium">
          <span>Net Worth</span>
          <span className="text-green-400">{settings.currencySymbol}300.00</span>
        </div>
      </div>
    </div>
  );
}