const LIVE_API_URL = 'https://parkshare-backend-emd8.onrender.com/api/v1';
const DEV_API_URL = 'http://localhost:5000/api/v1';

export const APP_CONFIG = {
  NAME: 'ParkShare',
  TAGLINE: 'Verified Residential Parking Marketplace',
  API_BASE_URL:
    import.meta.env.VITE_API_URL || (import.meta.env.PROD ? LIVE_API_URL : DEV_API_URL),
  ADMIN_CONSOLE_URL: import.meta.env.PROD ? 'https://admin.parkshare.in' : 'http://localhost:5173',
  REQUEST_TIMEOUT_MS: 12000,
  DEFAULT_COMMISSION_PERCENT: 12,
  DEFAULT_CITY_PRESETS: [
    { key: 'ALL', label: 'All Cities', q: '', lat: 28.6279, lng: 77.3649 },
    { key: 'MOHALI', label: 'Mohali', q: 'Mohali', lat: 30.7046, lng: 76.7179 },
    { key: 'BHUSAWAL', label: 'Bhusawal', q: 'Bhusawal', lat: 21.038072, lng: 75.784491 },
    { key: 'NOIDA', label: 'Noida', q: '', lat: 28.6279, lng: 77.3649 },
  ],
} as const;

export const STORAGE_KEYS = {
  THEME: 'ps_web_theme',
} as const;

export const ROUTES = {
  HOME: '/',
  EXPLORE: '/explore',
  FEATURES: '/features',
  HOSTS: '/hosts',
  FAQ: '/faq',
  CONTACT: '/contact',
} as const;

export const SPOT_TYPE_FILTERS = ['ALL', 'COVERED', 'BASEMENT', 'OPEN'] as const;
export const VEHICLE_SIZE_FILTERS = ['ALL', 'TWO_WHEELER', 'HATCHBACK', 'SEDAN', 'SUV'] as const;
