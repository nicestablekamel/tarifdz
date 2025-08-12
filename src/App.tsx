import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import LoginPage from './components/auth/LoginPage';
import SignupPage from './components/auth/SignupPage';
import ForgotPasswordPage from './components/auth/ForgotPasswordPage';
import ProtectedRoute from './components/ProtectedRoute';
import UsersManagement from './components/admin/UsersManagement';
import PricingManagement from './components/admin/PricingManagement';
import NewsManagement from './components/admin/NewsManagement';

function App() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Chargement...</div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin/users" 
            element={
              <ProtectedRoute requireAdmin>
                <div className="min-h-screen bg-gray-50 flex">
                  <div className="flex-1 p-6">
                    <UsersManagement />
                  </div>
                </div>
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/admin/pricing" 
            element={
              <ProtectedRoute requireAdmin>
                <div className="min-h-screen bg-gray-50 flex">
                  <div className="flex-1 p-6">
                    <PricingManagement />
                  </div>
                </div>
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/admin/news" 
            element={
              <ProtectedRoute requireAdmin>
                <div className="min-h-screen bg-gray-50 flex">
                  <div className="flex-1 p-6">
                    <NewsManagement />
                  </div>
                </div>
              </ProtectedRoute>
            } 
          />
          
          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;