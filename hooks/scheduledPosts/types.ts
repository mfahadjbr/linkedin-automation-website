export interface ScheduledPost {
  scheduled_post_id: string;
  user_id: string;
  platform: string;
  scheduled_time: string;
  post_data: {
    text?: string;
    media_id?: string;
    media_ids?: string[];
    linkedin_params?: {
      post_type: 'post' | 'video' | 'carousel';
      visibility: 'PUBLIC' | 'CONNECTIONS';
      text?: string;
      title?: string;
    };
    [key: string]: any;
  };
  status: 'scheduled' | 'posted' | 'failed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface ScheduledPostState {
  posts: ScheduledPost[];
  total: number;
  isLoading: boolean;
  error: string | null;
}

export interface ScheduledPostsListResponse {
  scheduled_posts: ScheduledPost[];
  total: number;
}

export interface ScheduledPostsListParams {
  platform?: string;
  status?: 'scheduled' | 'posted' | 'failed' | 'cancelled';
  limit?: number;
  offset?: number;
}

export interface CreateScheduledPostRequest {
  media_id?: string;
  media_ids?: string[];
  platforms: string[];
  text: string;
  scheduled_time?: string;
  linkedin_params?: {
    post_type: 'post' | 'video' | 'carousel';
    visibility: 'PUBLIC' | 'CONNECTIONS';
    text?: string;
    title?: string;
  };
}

export interface UpdateScheduledPostRequest {
  scheduled_time?: string;
  post_data?: object;
  status?: string;
}

export type ScheduledPostsAction =
  | { type: 'LIST_START' }
  | { type: 'LIST_SUCCESS'; payload: { posts: ScheduledPost[]; total: number } }
  | { type: 'LIST_FAILURE'; payload: string }
  | { type: 'CREATE_START' }
  | { type: 'CREATE_SUCCESS'; payload: ScheduledPost }
  | { type: 'CREATE_FAILURE'; payload: string }
  | { type: 'UPDATE_START'; payload: string }
  | { type: 'UPDATE_SUCCESS'; payload: ScheduledPost }
  | { type: 'UPDATE_FAILURE'; payload: string }
  | { type: 'DELETE_START'; payload: string }
  | { type: 'DELETE_SUCCESS'; payload: string }
  | { type: 'DELETE_FAILURE'; payload: string }
  | { type: 'CLEAR_ERROR' };

