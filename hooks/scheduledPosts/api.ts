import {
  ScheduledPostsListResponse,
  ScheduledPostsListParams,
  CreateScheduledPostRequest,
  UpdateScheduledPostRequest,
  ScheduledPost,
} from './types';

const API_BASE = 'https://backend.postsiva.com';

const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
};

export const scheduledPostsApi = {
  list: async (params?: ScheduledPostsListParams): Promise<ScheduledPostsListResponse> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required');
    }

    const queryParams = new URLSearchParams();
    if (params?.platform) queryParams.append('platform', params.platform);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.offset) queryParams.append('offset', params.offset.toString());

    const response = await fetch(
      `${API_BASE}/scheduled-posts/my-scheduled-posts?${queryParams.toString()}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Failed to fetch scheduled posts' }));
      throw new Error(error.detail || 'Failed to fetch scheduled posts');
    }

    return response.json();
  },

  create: async (data: CreateScheduledPostRequest): Promise<ScheduledPost> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required');
    }

    const response = await fetch(`${API_BASE}/post/all-in-one`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Failed to create scheduled post' }));
      throw new Error(error.detail || 'Failed to create scheduled post');
    }

    // The API returns a different format, we'll need to adapt it
    const result = await response.json();
    // Note: The all-in-one API might return results differently
    // This is a placeholder - you may need to adjust based on actual API response
    return result as any;
  },

  update: async (
    scheduledPostId: string,
    data: UpdateScheduledPostRequest
  ): Promise<ScheduledPost> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required');
    }

    const response = await fetch(`${API_BASE}/scheduled-posts/${scheduledPostId}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Failed to update scheduled post' }));
      throw new Error(error.detail || 'Failed to update scheduled post');
    }

    return response.json();
  },

  delete: async (scheduledPostId: string): Promise<void> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('Authentication required');
    }

    const response = await fetch(`${API_BASE}/scheduled-posts/${scheduledPostId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Failed to delete scheduled post' }));
      throw new Error(error.detail || 'Failed to delete scheduled post');
    }
  },
};

