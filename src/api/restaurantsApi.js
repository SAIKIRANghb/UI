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

export const restaurantsApi = {
  list: (params) => apiRequest(`/api/restaurant${queryString(params)}`),
  locations: () => apiRequest("/api/restaurant/locations"),
};
