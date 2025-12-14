import { LinkedInState, LinkedInAction } from './types';

export const initialLinkedInState: LinkedInState = {
  token: null,
  isConnected: false,
  isLoading: false,
  error: null,
};

export function linkedInReducer(state: LinkedInState, action: LinkedInAction): LinkedInState {
  switch (action.type) {
    case 'CONNECT_START':
      return { ...state, isLoading: true, error: null };
    
    case 'CONNECT_SUCCESS':
      return {
        ...state,
        token: action.payload,
        isConnected: true,
        isLoading: false,
        error: null,
      };
    
    case 'CONNECT_FAILURE':
      return {
        ...state,
        token: null,
        isConnected: false,
        isLoading: false,
        error: action.payload,
      };
    
    case 'DISCONNECT':
      return {
        ...state,
        token: null,
        isConnected: false,
        isLoading: false,
        error: null,
      };
    
    case 'SET_TOKEN':
      return {
        ...state,
        token: action.payload,
        isConnected: action.payload !== null,
      };
    
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };
    
    default:
      return state;
  }
}

