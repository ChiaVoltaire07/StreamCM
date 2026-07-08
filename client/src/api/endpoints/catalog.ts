import { apiRequest } from '../axiosClient';

export async function fetchCatalog<T>() {
  return apiRequest<{ data: T }>('/api/v1/catalog');
}

export async function fetchRecommendations<T>() {
  return apiRequest<{ data: T }>('/api/v1/recommendations');
}
