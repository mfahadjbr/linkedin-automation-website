export interface LinkedInToken {
  id: string;
  user_id: string;
  access_token: string;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface LinkedInState {
  token: LinkedInToken | null;
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LinkedInAuthResponse {
  success: boolean;
  data: {
    auth_url: string;
    user_id: string;
  };
}

export interface LinkedInTokensResponse {
  tokens: {
    linkedin: LinkedInToken | null;
  };
}

export type LinkedInAction =
  | { type: 'CONNECT_START' }
  | { type: 'CONNECT_SUCCESS'; payload: LinkedInToken }
  | { type: 'CONNECT_FAILURE'; payload: string }
  | { type: 'DISCONNECT' }
  | { type: 'SET_TOKEN'; payload: LinkedInToken | null }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'CLEAR_ERROR' };

