'use client';

import { useContext } from 'react';
import { AuthContext } from './AuthContext';
import { LoginRequest, SignupRequest } from './types';
import { authApi } from './api';

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  const { state, dispatch } = context;
  
  const login = async (credentials: LoginRequest) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const response = await authApi.login(credentials);
      
      // Only access localStorage in the browser
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', response.access_token);
      }
      
      dispatch({ 
        type: 'LOGIN_SUCCESS', 
        payload: { user: response.user, token: response.access_token } 
      });
      return response;
    } catch (error: any) {
      console.error('Login error:', error);
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message });
      throw error;
    }
  };

  const signup = async (data: SignupRequest) => {
    dispatch({ type: 'SIGNUP_START' });
    try {
      const response = await authApi.signup(data);
      
      // Only access localStorage in the browser
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', response.access_token);
      }
      
      dispatch({ 
        type: 'SIGNUP_SUCCESS', 
        payload: { user: response.user, token: response.access_token } 
      });
      return response;
    } catch (error: any) {
      console.error('Signup error:', error);
      dispatch({ type: 'SIGNUP_FAILURE', payload: error.message });
      throw error;
    }
  };

  const logout = () => {
    // Only access localStorage in the browser
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
    dispatch({ type: 'LOGOUT' });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  return {
    ...state,
    login,
    signup,
    logout,
    clearError,
  };
};

