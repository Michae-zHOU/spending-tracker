import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, subDays } from 'date-fns';

const FinancialContext = createContext();

export function useFinancial() {
  const context = useContext(FinancialContext);
  if (!context) {
    throw new Error('useFinancial must be used within a FinancialProvider');
  }
  return context;
}

export function FinancialProvider({ children }) {
  const { currentUser } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [income, setIncome] = useState([]);
  const [bills, setBills] = useState([]);
  const [debts, setDebts] = useState([]);
  const [savings, setSavings] = useState([]);
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    if (currentUser) {
      const userTransactions = JSON.parse(localStorage.getItem(`transactions_${currentUser.id}`)) || [];
      const userIncome = JSON.parse(localStorage.getItem(`income_${currentUser.id}`)) || [];
      const userBills = JSON.parse(localStorage.getItem(`bills_${currentUser.id}`)) || [];
      const userDebts = JSON.parse(localStorage.getItem(`debts_${currentUser.id}`)) || [];
      const userSavings = JSON.parse(localStorage.getItem(`savings_${currentUser.id}`)) || [];
      const userAccounts = JSON.parse(localStorage.getItem(`accounts_${currentUser.id}`)) || [
        { id: 'main', name: 'Main Account', balance: 2000.00, type: 'checking' }
      ];
      
      setTransactions(userTransactions);
      setIncome(userIncome);
      setBills(userBills);
      setDebts(userDebts);
      setSavings(userSavings);
      setAccounts(userAccounts);
    }
  }, [currentUser]);

  // Transaction management
  const addTransaction = (transactionData) => {
    if (!currentUser) return;

    const newTransaction = {
      id: Date.now().toString(),
      ...transactionData,
      userId: currentUser.id,
      createdAt: new Date().toISOString()
    };

    const updatedTransactions = [...transactions, newTransaction];
    setTransactions(updatedTransactions);
    localStorage.setItem(`transactions_${currentUser.id}`, JSON.stringify(updatedTransactions));
    
    return newTransaction;
  };

  // Income management
  const addIncomeEntry = (incomeData) => {
    if (!currentUser) return;

    const newIncome = {
      id: Date.now().toString(),
      ...incomeData,
      userId: currentUser.id,
      createdAt: new Date().toISOString()
    };

    const updatedIncome = [...income, newIncome];
    setIncome(updatedIncome);
    localStorage.setItem(`income_${currentUser.id}`, JSON.stringify(updatedIncome));
    
    return newIncome;
  };

  // Bills management
  const addBillEntry = (billData) => {
    if (!currentUser) return;

    const newBill = {
      id: Date.now().toString(),
      ...billData,
      userId: currentUser.id,
      createdAt: new Date().toISOString()
    };

    const updatedBills = [...bills, newBill];
    setBills(updatedBills);
    localStorage.setItem(`bills_${currentUser.id}`, JSON.stringify(updatedBills));
    
    return newBill;
  };

  // Debts management
  const addDebtEntry = (debtData) => {
    if (!currentUser) return;

    const newDebt = {
      id: Date.now().toString(),
      ...debtData,
      userId: currentUser.id,
      createdAt: new Date().toISOString()
    };

    const updatedDebts = [...debts, newDebt];
    setDebts(updatedDebts);
    localStorage.setItem(`debts_${currentUser.id}`, JSON.stringify(updatedDebts));
    
    return newDebt;
  };

  // Savings management
  const addSavingsEntry = (savingsData) => {
    if (!currentUser) return;

    const newSavings = {
      id: Date.now().toString(),
      ...savingsData,
      userId: currentUser.id,
      createdAt: new Date().toISOString()
    };

    const updatedSavings = [...savings, newSavings];
    setSavings(updatedSavings);
    localStorage.setItem(`savings_${currentUser.id}`, JSON.stringify(updatedSavings));
    
    return newSavings;
  };

  // Analytics functions
  const getTotalByCategory = (type = 'expense') => {
    const relevantTransactions = transactions.filter(t => t.type === type);
    return relevantTransactions.reduce((acc, transaction) => {
      acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
      return acc;
    }, {});
  };

  const getDailyExpenses = (days = 30) => {
    const endDate = new Date();
    const startDate = subDays(endDate, days);
    const dateRange = eachDayOfInterval({ start: startDate, end: endDate });
    
    return dateRange.map(date => {
      const dayExpenses = transactions.filter(t => {
        const transactionDate = new Date(t.date);
        return t.type === 'expense' && 
               transactionDate.toDateString() === date.toDateString();
      });
      
      const total = dayExpenses.reduce((sum, t) => sum + t.amount, 0);
      
      return {
        date: format(date, 'MMM dd'),
        amount: total
      };
    });
  };

  const getMonthlyBudgetVsActual = () => {
    const currentMonth = new Date();
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    
    const monthTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      return transactionDate >= monthStart && transactionDate <= monthEnd;
    });
    
    const actualByCategory = monthTransactions.reduce((acc, t) => {
      if (t.type === 'expense') {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
      }
      return acc;
    }, {});
    
    return actualByCategory;
  };

  const getTotalIncome = () => {
    return income.reduce((total, inc) => total + inc.amount, 0);
  };

  const getTotalExpenses = () => {
    return transactions.filter(t => t.type === 'expense')
                     .reduce((total, t) => total + t.amount, 0);
  };

  const getTotalBills = () => {
    return bills.reduce((total, bill) => total + bill.amount, 0);
  };

  const getTotalDebts = () => {
    return debts.reduce((total, debt) => total + debt.amount, 0);
  };

  const getTotalSavings = () => {
    return savings.reduce((total, saving) => total + saving.amount, 0);
  };

  const getAccountBalance = () => {
    return accounts.reduce((total, account) => total + account.balance, 0);
  };

  const value = {
    transactions,
    income,
    bills,
    debts,
    savings,
    accounts,
    addTransaction,
    addIncomeEntry,
    addBillEntry,
    addDebtEntry,
    addSavingsEntry,
    getTotalByCategory,
    getDailyExpenses,
    getMonthlyBudgetVsActual,
    getTotalIncome,
    getTotalExpenses,
    getTotalBills,
    getTotalDebts,
    getTotalSavings,
    getAccountBalance
  };

  return (
    <FinancialContext.Provider value={value}>
      {children}
    </FinancialContext.Provider>
  );
}