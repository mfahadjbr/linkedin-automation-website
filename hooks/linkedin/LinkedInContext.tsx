'use client';

import React, { createContext, useReducer, useEffect, ReactNode } from 'react';
import { linkedInReducer, initialLinkedInState } from './reducer';
import { LinkedInState, LinkedInAction, LinkedInToken } from './types';
import { linkedInApi } from './api';

interface LinkedInContextType {
  state: LinkedInState;
  dispatch: React.Dispatch<LinkedInAction>;
}

export const LinkedInContext = createContext<LinkedInContextType | undefined>(undefined);

export const LinkedInProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(linkedInReducer, initialLinkedInState);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      dispatch({ type: 'SET_LOADING', payload: true });
      linkedInApi.getTokens()
        .then((response) => {
          if (response.tokens.linkedin) {
            dispatch({ type: 'SET_TOKEN', payload: response.tokens.linkedin });
          }
        })
        .catch(() => {
          // Silently fail if tokens can't be fetched
        })
        .finally(() => {
          dispatch({ type: 'SET_LOADING', payload: false });
        });
    }
  }, []);

  return (
    <LinkedInContext.Provider value={{ state, dispatch }}>
      {children}
    </LinkedInContext.Provider>
  );
};

