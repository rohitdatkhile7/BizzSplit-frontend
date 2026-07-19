import { axiosInstance } from './axios';
import type { AxiosRequestConfig, AxiosResponse } from 'axios';

export interface ApiRequestArgs extends AxiosRequestConfig {
  url: string;
}

export const apiRequest = async <T>(args: ApiRequestArgs): Promise<T> => {
  try {
    const response: AxiosResponse<T> = await axiosInstance(args);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message || 'An error occurred';
  }
};
