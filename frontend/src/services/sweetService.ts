import api from './api';
import { Sweet } from '../types';

export const sweetService = {
  getAll: async (): Promise<Sweet[]> => {
    const response = await api.get<Sweet[]>('/sweets');
    return response.data;
  },

  search: async (params: {
    name?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
  }): Promise<Sweet[]> => {
    const response = await api.get<Sweet[]>('/sweets/search', { params });
    return response.data;
  },

  create: async (sweet: Omit<Sweet, '_id'>): Promise<Sweet> => {
    const response = await api.post<Sweet>('/sweets', sweet);
    return response.data;
  },

  update: async (id: string, sweet: Partial<Sweet>): Promise<Sweet> => {
    const response = await api.put<Sweet>(`/sweets/${id}`, sweet);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/sweets/${id}`);
  },

  purchase: async (id: string, quantity: number): Promise<Sweet> => {
    const response = await api.post<{ sweet: Sweet }>(`/sweets/${id}/purchase`, { quantity });
    return response.data.sweet;
  },

  restock: async (id: string, quantity: number): Promise<Sweet> => {
    const response = await api.post<{ sweet: Sweet }>(`/sweets/${id}/restock`, { quantity });
    return response.data.sweet;
  },
};
