import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

const ExpenseContext = createContext();

export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
}

export function ExpenseProvider({ children }) {
  const { currentUser } = useAuth();
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    if (currentUser) {
      const userExpenses = JSON.parse(localStorage.getItem(`expenses_${currentUser.id}`)) || [];
      setExpenses(userExpenses);
    } else {
      setExpenses([]);
    }
  }, [currentUser]);

  const addExpense = (expenseData) => {
    if (!currentUser) return;

    const newExpense = {
      id: Date.now().toString(),
      ...expenseData,
      userId: currentUser.id,
      createdAt: new Date().toISOString()
    };

    const updatedExpenses = [...expenses, newExpense];
    setExpenses(updatedExpenses);
    localStorage.setItem(`expenses_${currentUser.id}`, JSON.stringify(updatedExpenses));
    
    return newExpense;
  };

  const updateExpense = (id, updates) => {
    if (!currentUser) return;

    const updatedExpenses = expenses.map(expense =>
      expense.id === id ? { ...expense, ...updates } : expense
    );

    setExpenses(updatedExpenses);
    localStorage.setItem(`expenses_${currentUser.id}`, JSON.stringify(updatedExpenses));
  };

  const deleteExpense = (id) => {
    if (!currentUser) return;

    const updatedExpenses = expenses.filter(expense => expense.id !== id);
    setExpenses(updatedExpenses);
    localStorage.setItem(`expenses_${currentUser.id}`, JSON.stringify(updatedExpenses));
  };

  const getExpensesByDateRange = (startDate, endDate) => {
    return expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate >= startDate && expenseDate <= endDate;
    });
  };

  const getExpensesByCategory = (category) => {
    return expenses.filter(expense => expense.category === category);
  };

  const getTotalByCategory = () => {
    return expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {});
  };

  const getTotalSpent = () => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  };

  const value = {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense,
    getExpensesByDateRange,
    getExpensesByCategory,
    getTotalByCategory,
    getTotalSpent
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
}