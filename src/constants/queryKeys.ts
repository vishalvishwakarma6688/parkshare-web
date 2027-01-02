/**
 * Single source of truth for all TanStack React Query cache keys.
 */
export const QUERY_KEYS = {
  HEALTH: ['public', 'health'] as const,
  SPOTS: {
    SEARCH: (params: Record<string, unknown>) => ['public', 'spots', 'search', params] as const,
    DETAIL: (id: string) => ['public', 'spots', 'detail', id] as const,
    SUGGESTED_PRICE: (params: Record<string, unknown>) => ['public', 'spots', 'suggested-price', params] as const,
  },
  SOCIETIES: ['public', 'societies'] as const,
  CONTENT: {
    CONFIG: ['public', 'content', 'config'] as const,
    FAQ: ['public', 'content', 'faq'] as const,
    POLICIES: ['public', 'content', 'policies'] as const,
  },
  COUPONS: {
    ACTIVE: ['public', 'coupons', 'active'] as const,
  },
} as const;
