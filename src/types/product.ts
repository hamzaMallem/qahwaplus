// Product Types for Qahwa+ E-Commerce Store

export type ProductCategory =
  | 'coffee'
  | 'tea'
  | 'desserts'
  | 'pastries'
  | 'sandwiches'
  | 'cold-drinks'
  | 'hot-drinks'
  | 'merchandise';

export type ProductSize = 'small' | 'medium' | 'large';

export interface ProductVariant {
  id: string;
  size: ProductSize;
  price: number;
  available: boolean;
}

export interface ProductCustomization {
  id: string;
  name: {
    en: string;
    ar: string;
  };
  options: {
    id: string;
    name: {
      en: string;
      ar: string;
    };
    price: number;
  }[];
  required: boolean;
  multiSelect: boolean;
}

export interface Product {
  id: string;
  name: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  shortDescription?: {
    en: string;
    ar: string;
  };
  category: ProductCategory;
  basePrice: number;
  variants?: ProductVariant[];
  images: string[];
  tags: string[];
  featured: boolean;
  available: boolean;
  customizations?: ProductCustomization[];
  nutritionInfo?: {
    calories?: number;
    caffeine?: number;
    allergens?: string[];
  };
  rating?: number;
  reviewCount?: number;
  preparationTime?: number; // in minutes
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: ProductVariant;
  selectedCustomizations?: {
    customizationId: string;
    optionIds: string[];
  }[];
  specialInstructions?: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
  promoCode?: string;
}
