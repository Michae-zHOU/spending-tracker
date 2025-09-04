import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useFinancial } from '../context/FinancialContext';
import { useBudget } from '../context/BudgetContext';
import { 
  DollarSign, 
  Plus, 
  LogOut, 
  Settings,
  Calendar,
  TrendingUp,
  TrendingDown,
  PieChart,
  BarChart3,
  Target,
  CreditCard,
  Banknote,
  PiggyBank
} from 'lucide-react';
import { format } from 'date-fns';

// Import components we'll create
import TopMetricsBar from '../components/dashboard/TopMetricsBar';
import SummarySection from '../components/dashboard/SummarySection';
import IncomeSection from '../components/dashboard/IncomeSection';
import ExpensesSection from '../components/dashboard/ExpensesSection';
import BillsSection from '../components/dashboard/BillsSection';
import DebtsSection from '../components/dashboard/DebtsSection';
import SavingsSection from '../components/dashboard/SavingsSection';
import ChartsGrid from '../components/dashboard/ChartsGrid';
import TransactionLog from '../components/dashboard/TransactionLog';

export default function ComprehensiveDashboard() {
  const { currentUser, logout } = useAuth();
  const { settings } = useBudget();
  const [activeSection, setActiveSection] = useState('overview');

  const handleLogout = () => {
    logout();
  };

  const currentDate = format(new Date(), 'MMMM yyyy').toUpperCase();

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="h-8 w-8 flex items-center justify-center rounded-full bg-blue-600 mr-3">
                <DollarSign className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Financial Dashboard</h1>
                <p className="text-sm text-gray-400">Welcome back, {currentUser?.name}</p>
              </div>
            </div>
            
            {/* Current Month Display */}
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white">{currentDate}</h2>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="inline-flex items-center px-4 py-2 border border-gray-600 text-sm font-medium rounded-md text-gray-300 bg-gray-700 hover:bg-gray-600 transition-colors">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 border border-gray-600 text-sm font-medium rounded-md text-gray-300 bg-gray-700 hover:bg-gray-600 transition-colors"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Top Metrics Bar */}
      <TopMetricsBar />

      {/* Main Dashboard Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Summary & Income */}
          <div className="space-y-6">
            <SummarySection />
            <IncomeSection />
            <SavingsSection />
          </div>

          {/* Middle Column - Expenses & Bills */}
          <div className="space-y-6">
            <ExpensesSection />
            <BillsSection />
          </div>

          {/* Right Column - Debts & Charts */}
          <div className="space-y-6">
            <DebtsSection />
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Cash Flow Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Income</span>
                  <span className="text-green-400 font-medium">{settings.currencySymbol}1,720.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Expenses</span>
                  <span className="text-red-400 font-medium">{settings.currencySymbol}985.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Bills</span>
                  <span className="text-red-400 font-medium">{settings.currencySymbol}235.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Debts</span>
                  <span className="text-red-400 font-medium">{settings.currencySymbol}300.00</span>
                </div>
                <hr className="border-gray-600" />
                <div className="flex justify-between items-center font-semibold">
                  <span className="text-white">Net Flow</span>
                  <span className="text-green-400">{settings.currencySymbol}200.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="mt-8">
          <ChartsGrid />
        </div>

        {/* Transaction Log */}
        <div className="mt-8">
          <TransactionLog />
        </div>
      </main>
    </div>
  );
}