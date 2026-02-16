
export enum View {
  CUSTOMER_DASHBOARD = 'CUSTOMER_DASHBOARD',
  CREATE_REQUEST = 'CREATE_REQUEST',
  FIXER_PORTAL = 'FIXER_PORTAL'
}

export interface Fixer {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  basePrice: number;
  eta: number;
  image: string;
  isTopRated?: boolean;
}

export interface Job {
  id: string;
  customer: string;
  initials: string;
  serviceType: string;
  time: string;
  payout: number;
  status: 'En Route' | 'Scheduled' | 'Completed';
}
