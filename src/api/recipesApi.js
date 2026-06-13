import { apiRequest } from "./client";

const queryString = (params = {}) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.set(key, value);
    }
  });
  const text = query.toString();
  return text ? `?${text}` : "";
};

export const recipesApi = {
  list: (params) => apiRequest(`/api/recipes${queryString(params)}`),
  today: (limit = 8) => apiRequest(`/api/recipes/today${queryString({ limit })}`),
  categories: () => apiRequest("/api/recipes/categories"),
  areas: () => apiRequest("/api/recipes/areas"),
};
