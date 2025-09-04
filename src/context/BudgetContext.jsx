import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

const BudgetContext = createContext();

export function useBudget() {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
}

export function BudgetProvider({ children }) {
  const { currentUser } = useAuth();
  const [budgets, setBudgets] = useState({
    income: {},
    expenses: {},
    bills: {},
    debts: {},
    savings: {}
  });
  const [settings, setSettings] = useState({
    currency: 'USD',
    currencySymbol: '$'
  });

  useEffect(() => {
    if (currentUser) {
      const userBudgets = JSON.parse(localStorage.getItem(`budgets_${currentUser.id}`)) || {
        income: {},
        expenses: {},
        bills: {},
        debts: {},
        savings: {}
      };
      const userSettings = JSON.parse(localStorage.getItem(`settings_${currentUser.id}`)) || {
        currency: 'USD',
        currencySymbol: '$'
      };
      setBudgets(userBudgets);
      setSettings(userSettings);
    }
  }, [currentUser]);

  const saveBudgets = (newBudgets) => {
    if (!currentUser) return;
    setBudgets(newBudgets);
    localStorage.setItem(`budgets_${currentUser.id}`, JSON.stringify(newBudgets));
  };

  const saveSettings = (newSettings) => {
    if (!currentUser) return;
    setSettings(newSettings);
    localStorage.setItem(`settings_${currentUser.id}`, JSON.stringify(newSettings));
  };

  // Income management
  const addIncomeBudget = (category, expectedAmount) => {
    const newBudgets = {
      ...budgets,
      income: {
        ...budgets.income,
        [category]: expectedAmount
      }
    };
    saveBudgets(newBudgets);
  };

  // Expense budget management
  const addExpenseBudget = (category, budgetAmount) => {
    const newBudgets = {
      ...budgets,
      expenses: {
        ...budgets.expenses,
        [category]: budgetAmount
      }
    };
    saveBudgets(newBudgets);
  };

  // Bills management
  const addBill = (billData) => {
    const newBudgets = {
      ...budgets,
      bills: {
        ...budgets.bills,
        [billData.id]: billData
      }
    };
    saveBudgets(newBudgets);
  };

  // Debts management
  const addDebt = (debtData) => {
    const newBudgets = {
      ...budgets,
      debts: {
        ...budgets.debts,
        [debtData.id]: debtData
      }
    };
    saveBudgets(newBudgets);
  };

  // Savings management
  const addSavingsGoal = (goalData) => {
    const newBudgets = {
      ...budgets,
      savings: {
        ...budgets.savings,
        [goalData.id]: goalData
      }
    };
    saveBudgets(newBudgets);
  };

  const value = {
    budgets,
    settings,
    addIncomeBudget,
    addExpenseBudget,
    addBill,
    addDebt,
    addSavingsGoal,
    saveSettings
  };

  return (
    <BudgetContext.Provider value={value}>
      {children}
    </BudgetContext.Provider>
  );
}