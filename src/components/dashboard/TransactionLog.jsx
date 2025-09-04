import React, { useState } from 'react';
import { useBudget } from '../../context/BudgetContext';
import { Search, Filter, Plus } from 'lucide-react';

export default function TransactionLog() {
  const { settings } = useBudget();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const transactions = [
    {
      id: 1,
      date: '2024-09-01',
      category: 'Groceries',
      description: 'Weekly grocery shopping',
      amount: -85.50,
      balance: 1914.50
    },
    {
      id: 2,
      date: '2024-09-02',
      category: 'Income',
      description: 'Salary deposit',
      amount: 1500.00,
      balance: 3414.50
    },
    {
      id: 3,
      date: '2024-09-03',
      category: 'Entertainment',
      description: 'Movie tickets',
      amount: -25.00,
      balance: 3389.50
    },
    {
      id: 4,
      date: '2024-09-04',
      category: 'Food',
      description: 'Restaurant dinner',
      amount: -65.75,
      balance: 3323.75
    },
    {
      id: 5,
      date: '2024-09-05',
      category: 'Transport',
      description: 'Gas station',
      amount: -45.00,
      balance: 3278.75
    },
    {
      id: 6,
      date: '2024-09-06',
      category: 'Bills',
      description: 'Electricity bill',
      amount: -120.00,
      balance: 3158.75
    },
    {
      id: 7,
      date: '2024-09-07',
      category: 'Shopping',
      description: 'Clothing purchase',
      amount: -89.99,
      balance: 3068.76
    },
    {
      id: 8,
      date: '2024-09-08',
      category: 'Healthcare',
      description: 'Pharmacy',
      amount: -15.50,
      balance: 3053.26
    }
  ];

  const categories = ['All', 'Income', 'Groceries', 'Entertainment', 'Food', 'Transport', 'Bills', 'Shopping', 'Healthcare'];

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || selectedCategory === 'All' || transaction.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">TRANSACTION LOG</h3>
        <button className="inline-flex items-center px-3 py-2 border border-gray-600 text-sm font-medium rounded-md text-gray-300 bg-gray-700 hover:bg-gray-600 transition-colors">
          <Plus className="h-4 w-4 mr-2" />
          Add Transaction
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-600 rounded-md leading-5 bg-gray-700 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="sm:w-48">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-4 w-4 text-gray-400" />
            </div>
            <select
              className="block w-full pl-10 pr-3 py-2 border border-gray-600 rounded-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead>
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Description
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                Balance
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {filteredTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-gray-700 transition-colors">
                <td className="px-4 py-3 text-sm text-gray-300">
                  {new Date(transaction.date).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    transaction.amount > 0 
                      ? 'bg-green-900 text-green-300' 
                      : 'bg-red-900 text-red-300'
                  }`}>
                    {transaction.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-300">
                  {transaction.description}
                </td>
                <td className={`px-4 py-3 text-sm text-right font-medium ${
                  transaction.amount > 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {transaction.amount > 0 ? '+' : ''}{settings.currencySymbol}{Math.abs(transaction.amount).toFixed(2)}
                </td>
                <td className="px-4 py-3 text-sm text-right text-white font-medium">
                  {settings.currencySymbol}{transaction.balance.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredTransactions.length === 0 && (
        <div className="text-center py-8">
          <div className="mx-auto h-16 w-16 bg-gray-700 rounded-full flex items-center justify-center mb-4">
            <Search className="h-8 w-8 text-gray-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-300 mb-2">No transactions found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
        </div>
      )}

      {/* Summary Footer */}
      <div className="mt-6 pt-4 border-t border-gray-700">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-sm text-gray-400">Total Transactions</div>
            <div className="text-lg font-semibold text-white">{filteredTransactions.length}</div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Total Income</div>
            <div className="text-lg font-semibold text-green-400">
              {settings.currencySymbol}{filteredTransactions
                .filter(t => t.amount > 0)
                .reduce((sum, t) => sum + t.amount, 0)
                .toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Total Expenses</div>
            <div className="text-lg font-semibold text-red-400">
              {settings.currencySymbol}{Math.abs(filteredTransactions
                .filter(t => t.amount < 0)
                .reduce((sum, t) => sum + t.amount, 0))
                .toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Net Flow</div>
            <div className={`text-lg font-semibold ${
              filteredTransactions.reduce((sum, t) => sum + t.amount, 0) >= 0 
                ? 'text-green-400' 
                : 'text-red-400'
            }`}>
              {settings.currencySymbol}{filteredTransactions
                .reduce((sum, t) => sum + t.amount, 0)
                .toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}