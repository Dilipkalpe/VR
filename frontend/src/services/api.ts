import axios from 'axios';
import type { Property, PropertyFilters, VirtualTour, Booking, ChatMessage, FurnitureCatalogItem, PlacedFurniture, User } from '../types';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post<{ user: User; token: string }>('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post<{ user: User; token: string }>('/auth/login', data),
  getProfile: () => api.get<{ user: User }>('/auth/profile'),
};

export const propertyApi = {
  list: (filters?: PropertyFilters) =>
    api.get<{ properties: Property[]; total: number; page: number; pages: number }>('/properties', { params: filters }),
  get: (id: string) => api.get<{ property: Property }>(`/properties/${id}`),
  recommendations: (id: string) => api.get<{ recommendations: Property[] }>(`/properties/${id}/recommendations`),
  create: (data: Partial<Property>) => api.post<{ property: Property }>('/properties', data),
  update: (id: string, data: Partial<Property>) => api.put<{ property: Property }>(`/properties/${id}`, data),
  delete: (id: string) => api.delete(`/properties/${id}`),
};

export const tourApi = {
  get: (propertyId: string) => api.get<{ tour: VirtualTour }>(`/tours/${propertyId}`),
  saveStaging: (propertyId: string, roomId: string, furniture: PlacedFurniture[]) =>
    api.post<{ tour: VirtualTour }>(`/tours/${propertyId}/staging`, { roomId, furniture }),
};

export const bookingApi = {
  create: (data: { property: string; type: string; scheduledDate: string; notes?: string; contactPhone?: string }) =>
    api.post<{ booking: Booking }>('/bookings', data),
  getMy: () => api.get<{ bookings: Booking[] }>('/bookings/my'),
};

export const inquiryApi = {
  create: (data: { property: string; name: string; email: string; phone?: string; message: string }) =>
    api.post('/inquiries', data),
};

export const favoriteApi = {
  toggle: (propertyId: string) => api.post<{ favorites: string[]; isFavorite: boolean }>(`/favorites/${propertyId}`),
  list: () => api.get<{ favorites: Property[] }>('/favorites'),
};

export const aiApi = {
  chat: (messages: ChatMessage[], propertyId?: string) =>
    api.post<{ message: string }>('/ai/chat', { messages, propertyId }),
  furnitureRecommendations: (data: { roomType: string; style?: string; budget?: number; existingCategories?: string[] }) =>
    api.post<{ recommendations: FurnitureCatalogItem[] }>('/ai/furniture-recommendations', data),
  furnitureCatalog: () => api.get<{ catalog: FurnitureCatalogItem[] }>('/ai/furniture-catalog'),
};

export const uploadApi = {
  single: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api.post<{ url: string }>('/upload', form);
  },
  multiple: (files: File[]) => {
    const form = new FormData();
    files.forEach((f) => form.append('files', f));
    return api.post<{ files: { url: string }[] }>('/upload/multiple', form);
  },
};

export default api;
