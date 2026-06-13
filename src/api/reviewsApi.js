import { apiRequest } from "./client";

export const reviewsApi = {
  byRestaurant: (restaurantId, token) => apiRequest(`/api/review/restaurant/${restaurantId}`, { token }),
  createForRestaurant: (restaurantId, review, token) =>
    apiRequest(`/api/review/restaurant/${restaurantId}`, {
      method: "POST",
      token,
      body: review,
    }),
};
