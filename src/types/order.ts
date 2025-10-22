// Order Types for Qahwa+ E-Commerce Store

import { CartItem } from './product';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'out-for-delivery'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'cash' | 'card' | 'online';

export type DeliveryMethod = 'pickup' | 'delivery';

export interface Address {
  id?: string;
  fullName: string;
  phone: string;
  street: string;
  building: string;
  floor?: string;
  apartment?: string;
  area: string;
  city: string;
  landmark?: string;
  instructions?: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
  promoCode?: string;
  deliveryMethod: DeliveryMethod;
  deliveryAddress?: Address;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  estimatedTime?: number; // in minutes
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  statusHistory: {
    status: OrderStatus;
    timestamp: Date;
    note?: string;
  }[];
}

export interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount?: number;
  maxDiscount?: number;
  validFrom: Date;
  validUntil: Date;
  active: boolean;
  usageLimit?: number;
  usedCount: number;
}
