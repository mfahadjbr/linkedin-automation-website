import { LinkedInAuthResponse, LinkedInTokensResponse, LinkedInToken } from './types';

const API_BASE = 'https://backend.postsiva.com';

const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
};

export const linkedInApi = {
  createToken: async (): Promise<LinkedInAuthResponse> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required');
    }

    const response = await fetch(`${API_BASE}/oauth/linkedin/create-token`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Failed to create LinkedIn token' }));
      throw new Error(error.detail || 'Failed to create LinkedIn token');
    }
    
    return response.json();
  },

  getTokens: async (): Promise<LinkedInTokensResponse> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required');
    }

    const response = await fetch(`${API_BASE}/oauth/tokens`, {
      method: 'GET',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Failed to get tokens' }));
      throw new Error(error.detail || 'Failed to get tokens');
    }
    
    return response.json();
  },

  deleteToken: async (): Promise<void> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required');
    }

    const response = await fetch(`${API_BASE}/oauth/linkedin/delete-token`, {
      method: 'DELETE',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Failed to delete token' }));
      throw new Error(error.detail || 'Failed to delete token');
    }
  },
};

