export interface MediaItem {
  media_id: string;
  public_url: string;
  media_type: 'image' | 'video';
  platform: string;
  created_at: string;
  updated_at: string;
  file_name?: string;
  file_size?: number;
  mime_type?: string;
}

export interface MediaState {
  media: MediaItem[];
  total: number;
  isLoading: boolean;
  error: string | null;
  uploading: boolean;
  uploadProgress: number;
}

export interface UploadResponse {
  media_id: string;
  public_url: string;
  media_type: string;
  platform: string;
  created_at: string;
  updated_at: string;
}

export interface MediaListResponse {
  media: MediaItem[];
  total: number;
}

export interface MediaListParams {
  platform?: string;
  media_type?: 'image' | 'video';
  limit?: number;
  offset?: number;
}

export type MediaAction =
  | { type: 'UPLOAD_START' }
  | { type: 'UPLOAD_PROGRESS'; payload: number }
  | { type: 'UPLOAD_SUCCESS'; payload: MediaItem }
  | { type: 'UPLOAD_FAILURE'; payload: string }
  | { type: 'LIST_START' }
  | { type: 'LIST_SUCCESS'; payload: { media: MediaItem[]; total: number } }
  | { type: 'LIST_FAILURE'; payload: string }
  | { type: 'DELETE_START'; payload: string }
  | { type: 'DELETE_SUCCESS'; payload: string }
  | { type: 'DELETE_FAILURE'; payload: string }
  | { type: 'BULK_DELETE_SUCCESS'; payload: string[] }
  | { type: 'CLEAR_ERROR' };

