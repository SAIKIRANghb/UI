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

export const ordersApi = {
  restaurantStats: (restaurantId, token) => apiRequest(`/api/order/restaurant/stats/${restaurantId}`, { token }),
  restaurantOrders: (restaurantId, params, token) =>
    apiRequest(`/api/order/restaurant/${restaurantId}${queryString(params)}`, { token }),
  restaurantFilteredStats: (restaurantId, params, token) =>
    apiRequest(`/api/order/restaurant/stats/filters/${restaurantId}${queryString(params)}`, { token }),
  updateStatus: (orderId, status, token) =>
    apiRequest(`/api/order/status/${orderId}`, {
      method: "POST",
      token,
      body: { status },
    }),
};
