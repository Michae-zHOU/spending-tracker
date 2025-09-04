import React, { useState } from 'react';
import { useBudget } from '../../context/BudgetContext';
import { Plus } from 'lucide-react';

export default function DebtsSection() {
  const { settings } = useBudget();
  const [showAddForm, setShowAddForm] = useState(false);

  const debtsData = [
    { name: 'Bank1', due: '03/09/2024', budget: 400.00, actual: 0.00 },
    { name: 'Mortgage', due: '03/09/2024', budget: 250.00, actual: 0.00 },
    { name: 'Student Loan', due: '12/09/2024', budget: 100.00, actual: 0.00 },
    { name: 'Car', due: '12/09/2024', budget: 50.00, actual: 0.00 },
    { name: 'Personal Loan', due: '06/09/2024', budget: 25.00, actual: 0.00 }
  ];

  const totalBudget = debtsData.reduce((sum, debt) => sum + debt.budget, 0);
  const totalActual = debtsData.reduce((sum, debt) => sum + debt.actual, 0);

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">DEBTS</h3>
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
          <div className="text-center">DUE</div>
          <div className="text-center">BUDGET</div>
          <div className="text-center">ACTUAL</div>
        </div>
        
        <div className="space-y-2">
          {debtsData.map((debt, index) => (
            <div key={index} className="grid grid-cols-4 gap-4 items-center text-sm">
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  className="mr-2 rounded border-gray-600 bg-gray-700"
                />
                <span className="text-gray-300">{debt.name}</span>
              </div>
              <div className="text-center text-gray-400 text-xs">
                {debt.due}
              </div>
              <div className="text-center text-gray-400">
                {settings.currencySymbol} {debt.budget.toFixed(2)}
              </div>
              <div className="text-center text-white">
                {settings.currencySymbol} {debt.actual.toFixed(2)}
              </div>
            </div>
          ))}
          
          {/* Add empty rows */}
          {[...Array(5)].map((_, index) => (
            <div key={`empty-${index}`} className="grid grid-cols-4 gap-4 items-center text-sm">
              <div className="flex items-center">
                <input type="checkbox" className="mr-2 rounded border-gray-600 bg-gray-700" />
                <span className="text-gray-600"></span>
              </div>
              <div className="text-center text-gray-600"></div>
              <div className="text-center text-gray-600">{settings.currencySymbol}</div>
              <div className="text-center text-gray-600">{settings.currencySymbol}</div>
            </div>
          ))}
          
          <hr className="border-gray-600 my-2" />
          
          <div className="grid grid-cols-4 gap-4 items-center text-sm font-semibold">
            <div className="text-white">TOTAL</div>
            <div></div>
            <div className="text-center text-gray-400">
              {settings.currencySymbol} {totalBudget.toFixed(2)}
            </div>
            <div className="text-center text-white">
              {settings.currencySymbol} {totalActual.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}