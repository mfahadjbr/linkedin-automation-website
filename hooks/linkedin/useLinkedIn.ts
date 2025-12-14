'use client';

import { useContext } from 'react';
import { LinkedInContext } from './LinkedInContext';
import { linkedInApi } from './api';

export const useLinkedIn = () => {
  const context = useContext(LinkedInContext);
  
  if (context === undefined) {
    throw new Error('useLinkedIn must be used within a LinkedInProvider');
  }
  
  const { state, dispatch } = context;
  
  const connectLinkedIn = async () => {
    dispatch({ type: 'CONNECT_START' });
    try {
      const response = await linkedInApi.createToken();
      // Redirect to LinkedIn OAuth URL
      if (response.success && response.data.auth_url) {
        window.location.href = response.data.auth_url;
      } else {
        throw new Error('Failed to get LinkedIn auth URL');
      }
    } catch (error: any) {
      dispatch({ type: 'CONNECT_FAILURE', payload: error.message });
      throw error;
    }
  };

  const disconnectLinkedIn = async () => {
    try {
      await linkedInApi.deleteToken();
      dispatch({ type: 'DISCONNECT' });
    } catch (error: any) {
      dispatch({ type: 'CONNECT_FAILURE', payload: error.message });
      throw error;
    }
  };

  const refreshToken = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await linkedInApi.getTokens();
      dispatch({ type: 'SET_TOKEN', payload: response.tokens.linkedin });
      return response.tokens.linkedin;
    } catch (error: any) {
      dispatch({ type: 'SET_TOKEN', payload: null });
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  return {
    ...state,
    connectLinkedIn,
    disconnectLinkedIn,
    refreshToken,
    clearError,
  };
};

