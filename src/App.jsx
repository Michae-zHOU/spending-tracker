import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ExpenseProvider } from './context/ExpenseContext';
import { FinancialProvider } from './context/FinancialContext';
import { BudgetProvider } from './context/BudgetContext';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ComprehensiveDashboard from './pages/ComprehensiveDashboard';

function AppRoutes() {
  const { currentUser } = useAuth();
  
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <ComprehensiveDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/simple" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/" 
        element={currentUser ? <Navigate to="/dashboard" /> : <Landing />} 
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BudgetProvider>
        <FinancialProvider>
          <ExpenseProvider>
            <Router>
              <div className="App">
                <AppRoutes />
              </div>
            </Router>
          </ExpenseProvider>
        </FinancialProvider>
      </BudgetProvider>
    </AuthProvider>
  );
}

export default App;
