'use client';

import React, { createContext, useReducer, useEffect, ReactNode } from 'react';
import { authReducer, initialAuthState } from './reducer';
import { AuthState, AuthAction, User } from './types';
import { authApi } from './api';

interface AuthContextType {
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  useEffect(() => {
    // Check if we're in the browser before accessing localStorage
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        dispatch({ type: 'SET_LOADING', payload: true });
        authApi.getCurrentUser(token)
          .then((user: User) => {
            dispatch({ 
              type: 'LOGIN_SUCCESS', 
              payload: { user, token } 
            });
          })
          .catch((error) => {
            console.error('Failed to get current user:', error);
            localStorage.removeItem('token');
            dispatch({ type: 'SET_LOADING', payload: false });
          });
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};

