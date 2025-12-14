'use client';

import { useReducer, useCallback } from 'react';
import { scheduledPostsReducer, initialScheduledPostsState } from './reducer';
import {
  ScheduledPostsListParams,
  CreateScheduledPostRequest,
  UpdateScheduledPostRequest,
} from './types';
import { scheduledPostsApi } from './api';

export const useScheduledPosts = () => {
  const [state, dispatch] = useReducer(scheduledPostsReducer, initialScheduledPostsState);

  const list = useCallback(async (params?: ScheduledPostsListParams) => {
    dispatch({ type: 'LIST_START' });
    try {
      const response = await scheduledPostsApi.list(params);
      dispatch({
        type: 'LIST_SUCCESS',
        payload: { posts: response.scheduled_posts, total: response.total },
      });
      return response;
    } catch (error: any) {
      dispatch({ type: 'LIST_FAILURE', payload: error.message });
      throw error;
    }
  }, []);

  const create = useCallback(async (data: CreateScheduledPostRequest) => {
    dispatch({ type: 'CREATE_START' });
    try {
      const response = await scheduledPostsApi.create(data);
      // Note: You may need to fetch the list again or adapt based on API response
      dispatch({ type: 'CREATE_SUCCESS', payload: response });
      return response;
    } catch (error: any) {
      dispatch({ type: 'CREATE_FAILURE', payload: error.message });
      throw error;
    }
  }, []);

  const update = useCallback(
    async (scheduledPostId: string, data: UpdateScheduledPostRequest) => {
      dispatch({ type: 'UPDATE_START', payload: scheduledPostId });
      try {
        const response = await scheduledPostsApi.update(scheduledPostId, data);
        dispatch({ type: 'UPDATE_SUCCESS', payload: response });
        return response;
      } catch (error: any) {
        dispatch({ type: 'UPDATE_FAILURE', payload: error.message });
        throw error;
      }
    },
    []
  );

  const deletePost = useCallback(async (scheduledPostId: string) => {
    dispatch({ type: 'DELETE_START', payload: scheduledPostId });
    try {
      await scheduledPostsApi.delete(scheduledPostId);
      dispatch({ type: 'DELETE_SUCCESS', payload: scheduledPostId });
    } catch (error: any) {
      dispatch({ type: 'DELETE_FAILURE', payload: error.message });
      throw error;
    }
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  return {
    ...state,
    list,
    create,
    update,
    deletePost,
    clearError,
  };
};

