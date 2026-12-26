import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Moon, AlertCircle, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const {
    login,
    isAuthenticated,
    isCheckingAuth,
    isLoggingIn,
    error,
    clearError,
  } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (error) {
      clearError();
    }
  }, [email, password]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      return;
    }

    const result = await login(email.trim(), password);

    if (result.success) {
      navigate('/dashboard');
    }
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-luna-50 via-white to-blush-50">
        <div className="text-center">
          <Moon className="w-10 h-10 text-luna-500 mx-auto mb-4 animate-pulse" />
          <p className="text-luna-600 font-semibold">Checking your session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-luna-50 via-white to-blush-50 flex flex-col">
      <div className="flex items-center gap-2 px-6 py-6 border-b border-luna-200">
        <Moon className="w-8 h-8 text-luna-500" />
        <h1 className="text-2xl font-bold text-luna-700">Luna</h1>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-luna-100">
            <h2 className="text-3xl font-bold text-luna-900 mb-1">
              Welcome Back
            </h2>

            <p className="text-luna-600 mb-8">
              Log in to your account
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-luna-900 mb-2">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full px-4 py-3 pr-12 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-luna-400 hover:text-luna-600"
                  >
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn || !email || !password}
                className="w-full py-3 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-bold rounded-xl hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoggingIn ? 'Logging in...' : 'Log In'}
              </button>
            </form>

            <div className="my-6 flex items-center">
              <div className="flex-1 border-t border-luna-200" />
              <span className="px-3 text-luna-500 text-sm">New here?</span>
              <div className="flex-1 border-t border-luna-200" />
            </div>

            <Link
              to="/signup"
              className="block w-full py-3 border-2 border-luna-300 text-luna-700 font-bold rounded-xl text-center hover:bg-luna-50 transition"
            >
              Create an Account
            </Link>
          </div>

          <div className="text-center mt-6">
            <Link
              to="/"
              className="text-luna-600 hover:text-luna-900 font-medium transition text-sm"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;