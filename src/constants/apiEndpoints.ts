/**
 * Single source of truth for all public ParkShare backend REST endpoints.
 */
export const API_ENDPOINTS = {
  HEALTH: '/health',
  SPOTS: {
    SEARCH: '/spots/search',
    BY_ID: (id: string) => `/spots/${id}`,
    SUGGESTED_PRICE: '/spots/suggested-price',
    HEATMAP: '/spots/heatmap',
    REVIEWS: (id: string) => `/spots/${id}/reviews`,
  },
  SOCIETIES: {
    BASE: '/societies',
  },
  CONTENT: {
    CONFIG: '/content/config',
    FAQ: '/content/faq',
    POLICIES: '/content/policies',
  },
  COUPONS: {
    ACTIVE: '/coupons/active',
  },
} as const;
