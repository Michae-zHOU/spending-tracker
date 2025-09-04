import React, { useState } from 'react';
import { useBudget } from '../../context/BudgetContext';
import { Plus } from 'lucide-react';

export default function BillsSection() {
  const { settings } = useBudget();
  const [showAddForm, setShowAddForm] = useState(false);

  const billsData = [
    { name: 'Mortgage/rent', due: '03/09/2024', budget: 800.00, actual: 100.00 },
    { name: 'Car', due: '03/09/2024', budget: 100.00, actual: 100.00 },
    { name: 'Credit Card', due: '12/09/2024', budget: 50.00, actual: 50.00 },
    { name: 'Gas', due: '12/09/2024', budget: 50.00, actual: 50.00 },
    { name: 'Home Insurance', due: '06/09/2024', budget: 25.00, actual: 0.00 },
    { name: 'Internet', due: '20/09/2024', budget: 25.00, actual: 0.00 }
  ];

  const totalBudget = billsData.reduce((sum, bill) => sum + bill.budget, 0);
  const totalActual = billsData.reduce((sum, bill) => sum + bill.actual, 0);

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">BILLS</h3>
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
          {billsData.map((bill, index) => (
            <div key={index} className="grid grid-cols-4 gap-4 items-center text-sm">
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  className="mr-2 rounded border-gray-600 bg-gray-700"
                  defaultChecked={bill.actual > 0}
                />
                <span className="text-gray-300">{bill.name}</span>
              </div>
              <div className="text-center text-gray-400 text-xs">
                {bill.due}
              </div>
              <div className="text-center text-gray-400">
                {settings.currencySymbol} {bill.budget.toFixed(2)}
              </div>
              <div className="text-center text-white">
                {settings.currencySymbol} {bill.actual.toFixed(2)}
              </div>
            </div>
          ))}
          
          {/* Add empty rows for additional bills */}
          {[...Array(6)].map((_, index) => (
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

      {showAddForm && (
        <div className="border-t border-gray-700 pt-4">
          <div className="grid grid-cols-4 gap-2">
            <input
              type="text"
              placeholder="Bill name"
              className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm text-white"
            />
            <input
              type="date"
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
          </div>
          <div className="flex justify-end mt-2 space-x-2">
            <button 
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1 text-xs text-gray-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
              Add Bill
            </button>
          </div>
        </div>
      )}
    </div>
  );
}