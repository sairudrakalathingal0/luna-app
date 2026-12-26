import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { authAPI } from '../utils/api';
import { getAttribution } from '../utils/attribution';

const AuthContext = createContext(null);

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        isCheckingAuth: false,
        isLoggingIn: true,
        error: null,
      };

    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isCheckingAuth: false,
        isLoggingIn: false,
        isAuthenticated: true,
        user: action.payload,
        error: null,
      };

    case 'LOGIN_FAILURE':
      return {
        ...state,
        isCheckingAuth: false,
        isLoggingIn: false,
        isAuthenticated: false,
        user: null,
        error: action.payload,
      };

    case 'LOGOUT':
      return {
        ...state,
        isCheckingAuth: false,
        isLoggingIn: false,
        isAuthenticated: false,
        user: null,
        error: null,
      };

    case 'UPDATE_USER':
      return {
        ...state,
        user: {
          ...state.user,
          ...action.payload,
        },
      };

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};

const initialState = {
  isAuthenticated: false,
  user: null,
  isCheckingAuth: true,
  isLoggingIn: false,
  error: null,
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const checkStoredAuth = async () => {
      const token = localStorage.getItem('luna_token');

      if (!token) {
        dispatch({ type: 'LOGOUT' });
        return;
      }

      try {
        const response = await authAPI.getMe();

        localStorage.setItem(
          'luna_user',
          JSON.stringify(response.data.user)
        );

        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: response.data.user,
        });
      } catch (err) {
        localStorage.removeItem('luna_token');
        localStorage.removeItem('luna_user');

        dispatch({ type: 'LOGOUT' });
      }
    };

    checkStoredAuth();
  }, []);

  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' });

    try {
      const response = await authAPI.login({
        email,
        password,
      });

      const { token, user } = response.data;

      localStorage.setItem('luna_token', token);
      localStorage.setItem('luna_user', JSON.stringify(user));

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: user,
      });

      return {
        success: true,
        user,
      };
    } catch (err) {
      console.error('Login error:', err);

      const message =
        err.response?.data?.message ||
        err.message ||
        'Login failed. Please check your email and password.';

      dispatch({
        type: 'LOGIN_FAILURE',
        payload: message,
      });

      return {
        success: false,
        message,
      };
    }
  };

  const register = async (name, email, password) => {
    dispatch({ type: 'LOGIN_START' });

    try {
      const response = await authAPI.register({
        name,
        email,
        password,
        attribution: getAttribution(),
      });

      const { token, user } = response.data;

      localStorage.setItem('luna_token', token);
      localStorage.setItem('luna_user', JSON.stringify(user));

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: user,
      });

      return {
        success: true,
        user,
      };
    } catch (err) {
      console.error('Register error:', err);

      const message =
        err.response?.data?.message ||
        err.message ||
        'Registration failed. Please try again.';

      dispatch({
        type: 'LOGIN_FAILURE',
        payload: message,
      });

      return {
        success: false,
        message,
      };
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (err) {
      // ignore logout API error
    }

    localStorage.removeItem('luna_token');
    localStorage.removeItem('luna_user');

    dispatch({ type: 'LOGOUT' });
  };

  const updateUser = (userData) => {
    const updatedUser = {
      ...state.user,
      ...userData,
    };

    localStorage.setItem('luna_user', JSON.stringify(updatedUser));

    dispatch({
      type: 'UPDATE_USER',
      payload: userData,
    });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    isLoading: state.isCheckingAuth,
    isAuthLoading: state.isCheckingAuth,
    login,
    register,
    logout,
    updateUser,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};