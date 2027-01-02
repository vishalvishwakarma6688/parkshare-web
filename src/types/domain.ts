export type SpotType = 'COVERED' | 'OPEN' | 'BASEMENT';
export type VehicleSize = 'TWO_WHEELER' | 'HATCHBACK' | 'SEDAN' | 'SUV';

export interface SpotPricing {
  hourly?: number | null;
  daily?: number | null;
  monthly?: number | null;
  deposit: number;
  currency: string;
}

export interface PublicSpot {
  id: string;
  title: string;
  description?: string | null;
  societyName?: string | null;
  tower?: string | null;
  spotNumber?: string | null;
  address: string;
  city: string;
  pincode?: string | null;
  lat: number;
  lng: number;
  type: SpotType;
  vehicleSize: VehicleSize;
  hasEv: boolean;
  instantBook: boolean;
  photos: string[];
  rules: string[];
  ratingAvg: number;
  ratingCount: number;
  distanceKm?: number;
  pricing?: SpotPricing | null;
  host?: {
    id: string;
    name?: string | null;
    trustLevel?: string;
  };
}

export interface PublicSociety {
  id: string;
  name: string;
  city: string;
  address: string;
  maxOutsideVehicles: number;
  isPartnerApproved: boolean;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  sortOrder: number;
}

export interface PublicConfigMap {
  [key: string]: unknown;
}

export interface HealthStatus {
  service: string;
  status: string;
  database: string;
  uptimeSeconds: number;
}

export interface PublicCoupon {
  id: string;
  code: string;
  title: string;
  description?: string | null;
  discountType: 'FLAT' | 'PERCENT';
  discountValue: number;
  maxDiscount?: number | null;
  minOrderAmount: number;
  applicableTo: 'ALL' | 'HOURLY' | 'DAILY' | 'MONTHLY';
  firstBookingOnly: boolean;
  validTo?: string | null;
}
