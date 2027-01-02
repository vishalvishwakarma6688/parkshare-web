import { useQuery } from '@tanstack/react-query';
import { publicApi, type PublicSearchParams } from '@/api';
import { QUERY_KEYS } from '@/constants';

export const useHealth = () =>
  useQuery({
    queryKey: QUERY_KEYS.HEALTH,
    queryFn: () => publicApi.getHealth(),
    retry: 0,
    staleTime: 60 * 1000,
  });

export const usePublicSpots = (params: PublicSearchParams) =>
  useQuery({
    queryKey: QUERY_KEYS.SPOTS.SEARCH(params as unknown as Record<string, unknown>),
    queryFn: () => publicApi.searchSpots(params),
    retry: 0,
  });

export const usePublicSocieties = () =>
  useQuery({
    queryKey: QUERY_KEYS.SOCIETIES,
    queryFn: () => publicApi.getSocieties(),
    retry: 0,
  });

export const usePublicConfig = () =>
  useQuery({
    queryKey: QUERY_KEYS.CONTENT.CONFIG,
    queryFn: () => publicApi.getPublicConfig(),
    retry: 0,
  });

export const usePublicFaqs = () =>
  useQuery({
    queryKey: QUERY_KEYS.CONTENT.FAQ,
    queryFn: () => publicApi.getFaqs(),
    retry: 0,
  });

export const usePublicPolicies = () =>
  useQuery({
    queryKey: QUERY_KEYS.CONTENT.POLICIES,
    queryFn: () => publicApi.getPolicies(),
    retry: 0,
  });

export const useActiveCoupons = () =>
  useQuery({
    queryKey: QUERY_KEYS.COUPONS.ACTIVE,
    queryFn: () => publicApi.getActiveCoupons(),
    retry: 0,
    staleTime: 2 * 60 * 1000,
  });
