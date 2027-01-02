import { API_ENDPOINTS } from '@/constants';
import type {
  ApiResponse,
  FaqItem,
  HealthStatus,
  PaginatedResponse,
  PublicConfigMap,
  PublicCoupon,
  PublicSociety,
  PublicSpot,
  SpotType,
  VehicleSize,
} from '@/types';
import { apiClient } from '../client';

export interface PublicSearchParams {
  lat: number;
  lng: number;
  radius?: number;
  q?: string;
  type?: SpotType;
  vehicleSize?: VehicleSize;
  hasEv?: boolean;
  limit?: number;
}

export const publicApi = {
  getHealth: async () => {
    const res = await apiClient.get<ApiResponse<HealthStatus>>(API_ENDPOINTS.HEALTH);
    return res.data;
  },

  searchSpots: async (params: PublicSearchParams) => {
    const res = await apiClient.get<PaginatedResponse<PublicSpot>>(API_ENDPOINTS.SPOTS.SEARCH, {
      params: {
        lat: params.lat,
        lng: params.lng,
        radius: params.radius ?? 25,
        limit: params.limit ?? 24,
        ...(params.q ? { q: params.q } : {}),
        ...(params.type ? { type: params.type } : {}),
        ...(params.vehicleSize ? { vehicleSize: params.vehicleSize } : {}),
        ...(params.hasEv ? { hasEv: 'true' } : {}),
      },
    });
    return res.data;
  },

  getSpotById: async (id: string) => {
    const res = await apiClient.get<ApiResponse<PublicSpot>>(API_ENDPOINTS.SPOTS.BY_ID(id));
    return res.data;
  },

  getSocieties: async () => {
    const res = await apiClient.get<ApiResponse<PublicSociety[]>>(API_ENDPOINTS.SOCIETIES.BASE);
    return res.data;
  },

  getPublicConfig: async () => {
    const res = await apiClient.get<ApiResponse<PublicConfigMap>>(API_ENDPOINTS.CONTENT.CONFIG);
    return res.data;
  },

  getFaqs: async () => {
    const res = await apiClient.get<ApiResponse<FaqItem[]>>(API_ENDPOINTS.CONTENT.FAQ);
    return res.data;
  },

  getPolicies: async () => {
    const res = await apiClient.get<ApiResponse<Record<string, unknown>>>(API_ENDPOINTS.CONTENT.POLICIES);
    return res.data;
  },

  getActiveCoupons: async () => {
    const res = await apiClient.get<ApiResponse<PublicCoupon[]>>(API_ENDPOINTS.COUPONS.ACTIVE);
    return res.data;
  },
};
