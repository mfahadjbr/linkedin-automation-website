import { MediaState, MediaAction } from './types';

export const initialMediaState: MediaState = {
  media: [],
  total: 0,
  isLoading: false,
  error: null,
  uploading: false,
  uploadProgress: 0,
};

export function mediaReducer(state: MediaState, action: MediaAction): MediaState {
  switch (action.type) {
    case 'UPLOAD_START':
      return { 
        ...state, 
        uploading: true, 
        uploadProgress: 0,
        error: null 
      };
    
    case 'UPLOAD_PROGRESS':
      return {
        ...state,
        uploadProgress: action.payload,
      };
    
    case 'UPLOAD_SUCCESS':
      return {
        ...state,
        media: [action.payload, ...state.media],
        total: state.total + 1,
        uploading: false,
        uploadProgress: 0,
        error: null,
      };
    
    case 'UPLOAD_FAILURE':
      return {
        ...state,
        uploading: false,
        uploadProgress: 0,
        error: action.payload,
      };
    
    case 'LIST_START':
      return { 
        ...state, 
        isLoading: true, 
        error: null 
      };
    
    case 'LIST_SUCCESS':
      return {
        ...state,
        media: action.payload.media,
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
    
    case 'DELETE_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    
    case 'DELETE_SUCCESS':
      return {
        ...state,
        media: state.media.filter(item => item.media_id !== action.payload),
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
    
    case 'BULK_DELETE_SUCCESS':
      return {
        ...state,
        media: state.media.filter(item => !action.payload.includes(item.media_id)),
        total: state.total - action.payload.length,
        isLoading: false,
        error: null,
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

