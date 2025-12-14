import { ScheduledPostState, ScheduledPostsAction } from './types';

export const initialScheduledPostsState: ScheduledPostState = {
  posts: [],
  total: 0,
  isLoading: false,
  error: null,
};

export function scheduledPostsReducer(
  state: ScheduledPostState,
  action: ScheduledPostsAction
): ScheduledPostState {
  switch (action.type) {
    case 'LIST_START':
      return { ...state, isLoading: true, error: null };
    
    case 'LIST_SUCCESS':
      return {
        ...state,
        posts: action.payload.posts,
        total: action.payload.total,
        isLoading: false,
        error: null,
      };
    
    case 'LIST_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    
    case 'CREATE_START':
      return { ...state, isLoading: true, error: null };
    
    case 'CREATE_SUCCESS':
      return {
        ...state,
        posts: [action.payload, ...state.posts],
        total: state.total + 1,
        isLoading: false,
        error: null,
      };
    
    case 'CREATE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    
    case 'UPDATE_START':
      return { ...state, isLoading: true, error: null };
    
    case 'UPDATE_SUCCESS':
      return {
        ...state,
        posts: state.posts.map(post =>
          post.scheduled_post_id === action.payload.scheduled_post_id
            ? action.payload
            : post
        ),
        isLoading: false,
        error: null,
      };
    
    case 'UPDATE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    
    case 'DELETE_START':
      return { ...state, isLoading: true, error: null };
    
    case 'DELETE_SUCCESS':
      return {
        ...state,
        posts: state.posts.filter(
          post => post.scheduled_post_id !== action.payload
        ),
        total: state.total - 1,
        isLoading: false,
        error: null,
      };
    
    case 'DELETE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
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

