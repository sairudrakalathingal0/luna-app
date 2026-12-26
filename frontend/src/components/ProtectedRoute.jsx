// src/components/ProtectedRoute.jsx
// Concepts: Route guards, conditional rendering based on auth state

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Moon } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  // Show loading spinner while checking auth status
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-luna-50 to-blush-50">
        <div className="text-center">
          <Moon className="w-12 h-12 text-luna-500 mx-auto mb-4 animate-pulse" />
          <p className="text-luna-600 font-medium">Loading Luna...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
