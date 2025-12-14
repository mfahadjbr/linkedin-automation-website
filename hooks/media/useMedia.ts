'use client';

import { useReducer, useCallback } from 'react';
import { mediaReducer, initialMediaState } from './reducer';
import { MediaListParams } from './types';
import { mediaApi } from './api';

export const useMedia = () => {
  const [state, dispatch] = useReducer(mediaReducer, initialMediaState);

  const upload = useCallback(async (
    file: File,
    mediaType: 'image' | 'video',
    platform: string = 'linkedin'
  ) => {
    dispatch({ type: 'UPLOAD_START' });
    try {
      const response = await mediaApi.upload(
        file,
        mediaType,
        platform,
        (progress) => {
          dispatch({ type: 'UPLOAD_PROGRESS', payload: progress });
        }
      );
      dispatch({ type: 'UPLOAD_SUCCESS', payload: response });
      return response;
    } catch (error: any) {
      dispatch({ type: 'UPLOAD_FAILURE', payload: error.message });
      throw error;
    }
  }, []);

  const list = useCallback(async (params?: MediaListParams) => {
    dispatch({ type: 'LIST_START' });
    try {
      const response = await mediaApi.list(params);
      dispatch({ type: 'LIST_SUCCESS', payload: response });
      return response;
    } catch (error: any) {
      dispatch({ type: 'LIST_FAILURE', payload: error.message });
      throw error;
    }
  }, []);

  const deleteMedia = useCallback(async (mediaId: string) => {
    dispatch({ type: 'DELETE_START', payload: mediaId });
    try {
      await mediaApi.delete(mediaId);
      dispatch({ type: 'DELETE_SUCCESS', payload: mediaId });
    } catch (error: any) {
      dispatch({ type: 'DELETE_FAILURE', payload: error.message });
      throw error;
    }
  }, []);

  const bulkDelete = useCallback(async (mediaIds: string[]) => {
    dispatch({ type: 'LIST_START' });
    try {
      await mediaApi.bulkDelete(mediaIds);
      dispatch({ type: 'BULK_DELETE_SUCCESS', payload: mediaIds });
    } catch (error: any) {
      dispatch({ type: 'LIST_FAILURE', payload: error.message });
      throw error;
    }
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  return {
    ...state,
    upload,
    list,
    deleteMedia,
    bulkDelete,
    clearError,
  };
};

